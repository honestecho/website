# Sources Sought study (page: /sources-sought-to-solicitation/)

Question: how many FY2024 Sources Sought notices were followed by a solicitation from the same buyer within two years?

Source: public SAM.gov Contract Opportunities records only. Query: `method.sql`.

| Batch | Notices | By number | By title | Linked | <=30d | <=60d | <=90d | <=180d | <=365d |
|---|---|---|---|---|---|---|---|---|---|
| VA | 5350 | 732 | 1126 | 1473 | 781 | 1108 | 1246 | 1402 | 1458 |
| DLA | 3258 | 491 | 535 | 786 | 303 | 445 | 505 | 641 | 744 |
| Air Force | 3325 | 339 | 633 | 812 | 322 | 523 | 627 | 729 | 789 |
| Army | 4334 | 710 | 823 | 1206 | 332 | 619 | 772 | 1014 | 1151 |
| Navy | 2506 | 424 | 472 | 717 | 191 | 351 | 414 | 577 | 680 |
| All other agencies | 8042 | 1018 | 1420 | 1951 | 648 | 1156 | 1404 | 1732 | 1904 |
| **Total** | **26815** | **3714** | **5009** | **6945** | **2577** | **4202** | **4968** | **6095** | **6726** |

Pooled median, from summed day counts: 3,440 linked by day 42 and 3,504 by day 43; half of 6,945 is 3,473, so 43 days.

## Hand check

60 random FY2024 notices, DLA excluded (its titles are mostly part names). Each was read beside the closest
later solicitation title from the same office. One reader (an AI assistant), titles and numbers only, no documents opened.

- 27 clearly the same buy (45%; 95% interval about 32% to 58%)
- 3 uncertain, counted as no
- 30 no match found
- The automatic rule caught 20 of the 27. It missed retitled and renumbered buys.

So the automatic 25.9% is a floor, not an estimate of the true rate.

## Known limits

- Solicitations released outside SAM.gov (GSA eBuy, vehicle holders, PIEE) are not seen.
- Agencies that keep the same number or title score higher, so agency rows are not a ranking.
- "Solicitation" means the SAM.gov types Solicitation and Combined Synopsis/Solicitation.
