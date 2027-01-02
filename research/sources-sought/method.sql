-- Sources Sought -> solicitation study. Read-only. Run in agency batches (the
-- whole set times out in one pass); change the agency list for each batch.
-- Counts per batch are summed in src/content/sources-sought-study.json.
-- Batches run 2027-01-01/02: VA+DLA | Army+Air Force+Navy | everything else.
begin read only; set local statement_timeout='55s'; set local work_mem='96MB';
with b as materialized (
  select notice_type='Sources Sought' ss, agency,
    regexp_replace(upper(solicitation_number),'[^A-Z0-9]','','g') sn,
    coalesce(office,'') office, posted_date,
    -- title with notice-type words and punctuation removed
    btrim(regexp_replace(regexp_replace(lower(title),'(sources? sought( notice| synopsis)?|request for information|market research|\mrfi\M|\mss\M|\mnotice of intent\M|pre-?solicitation|combined synopsis|synopsis|solicitation|\mrfq\M|\mrfp\M|\mamendment\M|\mnotice\M)',' ','g'),'[^a-z0-9]+',' ','g')) t
  from notice_history
  where agency in ('VETERANS AFFAIRS, DEPARTMENT OF','DEFENSE LOGISTICS AGENCY')
    and ((source_fy=2024 and notice_type='Sources Sought')
      or (source_fy between 2024 and 2026 and notice_type in ('Solicitation','Combined Synopsis/Solicitation')))),
-- one row per agency + notice number, first posting
s as materialized (select distinct on (agency,sn) agency, sn, posted_date p, md5(agency||sn) nk,
    case when length(t)>=15 then md5(agency||'|'||office||'|'||t) end k
  from b where ss and sn<>'' order by agency,sn,posted_date),
f as materialized (select md5(agency||sn) nk, md5(agency||'|'||office||'|'||t) k, posted_date d from b where not ss and sn<>''),
-- a title used by more than 3 solicitations in one office is too generic to count
rare as materialized (select k from f where k in (select k from s) group by k having count(distinct nk)<=3),
m1 as materialized (select s.nk, min(f.d) d from s join f on f.nk=s.nk
  where f.d>s.p and f.d<=s.p+730 and length(s.sn)>=9 and s.sn ~ '[0-9]{4}' group by 1),
m2 as materialized (select s.nk, min(f.d) d from s join rare using(k) join f on f.k=s.k
  where f.d>s.p and f.d<=s.p+730 group by 1),
j as (select s.agency, m1.d d1, m2.d d2, least(m1.d,m2.d)-s.p x from s left join m1 using(nk) left join m2 using(nk))
select agency, count(*) notices, count(d1) by_number, count(d2) by_title, count(x) linked,
  percentile_cont(0.5) within group (order by x) median_days,
  count(*) filter (where x<=30) d30, count(*) filter (where x<=60) d60, count(*) filter (where x<=90) d90,
  count(*) filter (where x<=180) d180, count(*) filter (where x<=365) d365
from j group by agency;
commit;
