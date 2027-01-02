import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Download, EyeOff, Search, SplitSquareHorizontal } from 'lucide-react';
import FlyIn from '../components/FlyIn';
import Notice from '../components/Notice';
import RelatedGuides from '../components/RelatedGuides';
import { BreadcrumbListSchema, GuideArticleSchema } from '../components/SchemaOrg';
import study from '../content/sources-sought-study.json';

// Every figure on this page comes from src/content/sources-sought-study.json.
// The query, batch totals and hand check are in research/sources-sought/.

const PAGE_PATH = '/sources-sought-to-solicitation/';
const PAGE_URL = `https://honestecho.com${PAGE_PATH}`;
const CSV_PATH = '/data/sources-sought-fy2024.csv';

const num = (n: number) => n.toLocaleString('en-US');
const pct = (part: number, whole: number) => (100 * part) / whole;
const overall = pct(study.linked, study.notices).toFixed(1);
const handPct = Math.round(pct(study.handCheck.followOn, study.handCheck.sample));
const timing = study.timing.map(t => ({ ...t, share: Math.round(pct(t.linked, study.linked)) }));
const shareBy = (days: number) => timing.find(t => t.days === days)?.share;

const title = 'How Often Does a Sources Sought Become a Solicitation?';
const description = `We followed ${num(study.notices)} SAM.gov Sources Sought notices for two years. At least 1 in 4 led to a solicitation, usually within about six weeks.`;

const uses = [
  {
    Icon: Clock,
    title: 'Plan for about six weeks',
    body: `Among the notices we could match, half had a solicitation within ${study.medianDays} days, and ${shareBy(30)}% had one within 30. If you answer a Sources Sought, start lining up teaming partners and past performance then, not when the solicitation posts.`,
  },
  {
    Icon: Search,
    title: 'Watch the office and title, not only the number',
    body: 'The solicitation often carries a different number from the Sources Sought. Matching on the number alone found about 14% of notices. Adding an exact title match in the same office raised that to about 26%. A saved search on the notice number will miss many follow-ons.',
  },
  {
    Icon: EyeOff,
    title: 'Six months of silence is a signal',
    body: `${shareBy(180)}% of the matches we found had appeared within 180 days. After that, a follow-on is still possible, but it is the exception. Ask the contracting office whether the requirement is still active before you spend more time on it.`,
  },
  {
    Icon: SplitSquareHorizontal,
    title: 'Do not rank agencies by this table',
    body: 'An agency that keeps the same title and number from notice to solicitation is easier to match, so it scores higher. Some agencies also release solicitations outside SAM.gov. Use a row to set expectations for that agency, not to compare it with another.',
  },
];

const faqs = [
  {
    q: 'What percentage of Sources Sought notices become solicitations?',
    a: `At least ${overall}% of the Sources Sought notices posted on SAM.gov in fiscal year 2024 were followed by a matching solicitation within two years. That is a minimum. When we checked ${study.handCheck.sample} random notices one by one, ${study.handCheck.followOn} of them (${handPct}%) clearly led to one.`,
  },
  {
    q: 'How long after a Sources Sought does the solicitation come out?',
    a: `The median was ${study.medianDays} days among the notices we could match. ${shareBy(30)}% had a solicitation within 30 days, ${shareBy(90)}% within 90 days and ${shareBy(180)}% within 180 days.`,
  },
  {
    q: 'Does no match mean the work was cancelled?',
    a: 'No. The agency may have renamed the requirement, used an existing contract, released it outside SAM.gov, or dropped it. SAM.gov records alone cannot tell those apart.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const datasetSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'SAM.gov Sources Sought notices followed by a solicitation, fiscal year 2024',
  description: `Counts of fiscal year 2024 SAM.gov Sources Sought notices matched to a later solicitation within ${study.followUpDays} days, by agency, with median days to solicitation.`,
  url: PAGE_URL,
  datePublished: study.analyzed,
  temporalCoverage: `${study.postedFrom}/${study.postedTo}`,
  isBasedOn: 'https://sam.gov/',
  creator: { '@type': 'Organization', name: 'Honest Echo LLC', url: 'https://honestecho.com' },
  distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `https://honestecho.com${CSV_PATH}` }],
};

const method = [
  `We took every Sources Sought notice posted on SAM.gov from October 1, 2023 to September 30, 2024, and kept the first posting of each notice number: ${num(study.notices)} notices.`,
  'For each one, we looked for a later Solicitation or Combined Synopsis/Solicitation from the same agency, posted within two years of the notice.',
  'A match needed either the same solicitation number, or the same title from the same contracting office after removing words like "Sources Sought" and "RFI". We ignored titles shared by more than three solicitations in one office, because they are too generic.',
  `To see what the rule misses, we compared ${study.handCheck.sample} random notices, one by one, with the closest later solicitation from the same office. This was an AI-assisted review of titles and numbers, not of the documents. ${study.handCheck.followOn} were clearly the same buy. The rule had caught ${study.handCheck.caughtByRule} of those. With a sample that small, the true share could be anywhere from about ${study.handCheck.low}% to ${study.handCheck.high}%. The sample left out the Defense Logistics Agency, whose titles are mostly part names.`,
];

export default function SourcesSoughtStudy() {
  return (
    <>
      <Helmet>
        <title>{`${title} | Honest Echo`}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://honestecho.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://honestecho.com/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(datasetSchema)}</script>
      </Helmet>
      <GuideArticleSchema path={PAGE_PATH} />
      <BreadcrumbListSchema
        items={[
          { name: 'Honest Echo', path: '/' },
          { name: 'Guides', path: '/resources/' },
          { name: 'Sources Sought Study', path: PAGE_PATH },
        ]}
      />

      {/* Hero */}
      <section className="pt-24 pb-12 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00c3ff]/10 border border-[#00c3ff]/20 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00c3ff]"></div>
            <span className="text-xs font-bold text-[#00c3ff] tracking-widest uppercase font-label">SAM.gov data study</span>
          </div>
          <h1 className="font-headline font-black text-4xl md:text-5xl lg:text-6xl text-white mb-5 tracking-tighter leading-tight drop-shadow-2xl max-w-5xl">
            How often does a Sources Sought become a solicitation?
          </h1>
          <p className="text-white text-xl leading-relaxed font-body max-w-3xl mb-4">
            At least 1 in 4. We followed {num(study.notices)} notices from fiscal year 2024 for two years each, and {overall}% led to a solicitation we could match.
          </p>
          <p className="text-[#a0b2c8] text-lg leading-relaxed font-body max-w-3xl">
            When one came, it usually came quickly: half arrived within {study.medianDays} days of the Sources Sought.
          </p>
        </div>
      </section>

      {/* Timing */}
      <section className="pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <Notice label="Read this first" tone="soft" align="left" className="mb-10">
            {overall}% is a minimum. Agencies often change the number or title between the two notices, and our matching misses some of those. When we checked {study.handCheck.sample} random notices one by one, {handPct}% clearly led to a solicitation.
          </Notice>
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight mb-3">How long it took</h2>
          <p className="text-[#a0b2c8] text-base font-body leading-relaxed mb-6 max-w-3xl">
            Share of the {num(study.linked)} matched solicitations that had posted by each point after the Sources Sought.
          </p>
          <dl className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {timing.map(t => (
              <div key={t.days} className="bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-6 flex flex-col-reverse justify-end">
                <dt className="text-[#a0b2c8] text-sm font-body mt-1">within {t.days === 365 ? 'a year' : `${t.days} days`}</dt>
                <dd className="font-headline font-black text-white text-4xl tracking-tight">{t.share}%</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Agency table */}
      <section className="pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight mb-3">By agency</h2>
          <p className="text-[#a0b2c8] text-base font-body leading-relaxed mb-6 max-w-3xl">
            The ten agencies with 500 or more Sources Sought notices that year, largest first. Each percentage is a minimum.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#1e2d4a] bg-[#0b1120]" tabIndex={0} role="region" aria-label="Sources Sought results by agency">
            <table className="w-full text-left text-sm font-body">
              <thead>
                <tr className="border-b border-[#1e2d4a] text-[#a0b2c8]">
                  <th scope="col" className="px-2.5 sm:px-6 py-4 font-headline font-bold tracking-tight">Agency</th>
                  <th scope="col" className="hidden sm:table-cell px-2.5 sm:px-6 py-4 font-headline font-bold tracking-tight text-right">Notices</th>
                  <th scope="col" className="px-2.5 sm:px-6 py-4 font-headline font-bold tracking-tight text-right">Led to a solicitation</th>
                  <th scope="col" className="px-2.5 sm:px-6 py-4 font-headline font-bold tracking-tight text-right">Median days</th>
                </tr>
              </thead>
              <tbody>
                {study.agencies.map(a => (
                  <tr key={a.name} className="border-b border-[#1e2d4a]">
                    <th scope="row" className="px-2.5 sm:px-6 py-4 text-white font-semibold">{a.name}</th>
                    <td className="hidden sm:table-cell px-2.5 sm:px-6 py-4 text-[#a0b2c8] text-right tabular-nums">{num(a.notices)}</td>
                    <td className="px-2.5 sm:px-6 py-4 text-white text-right tabular-nums">{pct(a.linked, a.notices).toFixed(1)}%</td>
                    <td className="px-2.5 sm:px-6 py-4 text-[#a0b2c8] text-right tabular-nums">{a.medianDays}</td>
                  </tr>
                ))}
                <tr className="bg-[#00c3ff]/5">
                  <th scope="row" className="px-2.5 sm:px-6 py-4 text-white font-bold">All agencies</th>
                  <td className="hidden sm:table-cell px-2.5 sm:px-6 py-4 text-white text-right tabular-nums">{num(study.notices)}</td>
                  <td className="px-2.5 sm:px-6 py-4 text-[#00c3ff] font-bold text-right tabular-nums">{overall}%</td>
                  <td className="px-2.5 sm:px-6 py-4 text-white text-right tabular-nums">{study.medianDays}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <a href={CSV_PATH} download className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#00c3ff] font-body hover:text-white transition-colors">
            <Download className="w-4 h-4" /> Download the table (CSV)
          </a>
        </div>
      </section>

      {/* What to do with it */}
      <section className="pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight mb-6">What to do with this</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {uses.map((u, i) => (
              <FlyIn key={u.title} delay={['', 'delay-150', 'delay-300', 'delay-[450ms]'][i % 4]}>
                <div className="bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-8 relative overflow-hidden group hover:border-[#00c3ff]/40 hover:shadow-[0_0_40px_rgba(0,195,255,0.08)] transition-all duration-500 h-full">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00c3ff]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 flex items-center justify-center relative overflow-visible shrink-0">
                      <div className="absolute inset-0 bg-[#00c3ff] blur-md opacity-20 group-hover:opacity-60 transition-opacity duration-500 rounded-full scale-150"></div>
                      <u.Icon className="w-5 h-5 text-[#00c3ff] group-hover:text-white drop-shadow-[0_0_8px_rgba(0,195,255,0.8)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,195,255,1)] transition-all duration-500 ease-out relative z-10" fill="currentColor" fillOpacity={0.15} strokeWidth={2} />
                    </div>
                    <h3 className="font-headline font-bold text-white text-xl tracking-tight pt-1.5">{u.title}</h3>
                  </div>
                  <p className="text-[#a0b2c8] text-sm font-body leading-relaxed">{u.body}</p>
                </div>
              </FlyIn>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/sources-sought-worth-responding/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00c3ff] text-[#030B17] font-bold rounded-lg shadow-[0_0_40px_rgba(0,195,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all font-headline"
            >
              Decide whether to respond
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight mb-6">How we counted</h2>
          <ol className="space-y-4 list-decimal pl-5 marker:text-[#00c3ff] marker:font-bold">
            {method.map(m => (
              <li key={m} className="text-[#a0b2c8] text-base font-body leading-relaxed pl-2">{m}</li>
            ))}
          </ol>
          <p className="text-[#a0b2c8] text-base font-body leading-relaxed mt-6">
            All records are public SAM.gov notices. You are welcome to quote these figures or reuse the table; please link to this page as the source so readers can see the limits. Found a mistake? <Link to="/contact/" className="text-[#00c3ff] font-semibold hover:text-white transition-colors">Tell us</Link> and we will correct it.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight mb-8">Common questions</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q} className="bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-6">
                <h3 className="font-headline font-bold text-white text-base mb-2">{f.q}</h3>
                <p className="text-[#a0b2c8] text-sm font-body leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides current={PAGE_PATH} />
    </>
  );
}
