Reading additional input from stdin...
OpenAI Codex v0.170.0
--------
workdir: C:\Users\aaron\OneDrive\Mojo
model: gpt-6.1-sol
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 01a26764-8c4b-7c33-b088-fc02486b404b
--------
user
Fact-check this FAR Part 16 page data per the brief at the top. Use web search to read the primary sources. Be specific.

<stdin>
# Review brief: one ship's data, Honest Echo website (FAR Part 16 page)

Triage row: "other logic or data change", one review of this ship. Review ONLY the JSON file below. No sweep of the codebase.

## What the ship does
Adds `src/content/far-parts/part-16.json`, which the existing page template renders at honestecho.com/far-overhaul/part-16/ (same template already serves Parts 15 and 19). It is a public, side-by-side comparison of the current FAR Part 16 (Types of Contracts) and the Revolutionary FAR Overhaul (RFO) model deviation text, read for small federal contractors. Also one line added to public/llms.txt describing the page.

## Already verified, do not re-report
`node scripts/check-far-data.mjs` passes (schema, .gov/.mil sources, ids, banned words, dates); the mojibake check passes; `npm run build` passes and prerenders /far-overhaul/part-16.

## What I need: FACT-CHECK against the primary sources (use web search / fetch)
The whole risk of this ship is a wrong regulatory claim on a public page. For each change card, the shortVersion lines, the FAQ answers, `codified`, `dod` and `agencyDates`, check the claim against the source it cites:
- Current FAR Part 16: https://www.acquisition.gov/far/part-16
- RFO model text: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 (July 2026 update implementing E.O. 14402)
- Proposed rule 2026-19160 (Federal Register, 2026-09-18)
- E.O. 14402 and the FAR Council's June 25, 2026 implementing guidance
- DoD class deviation 2026-O0045 and Rev 1 (acq.osd.mil DFARS overhaul deviation list)

Attack in this order:
1. The E.O. 14402 thresholds and who approves ($100M DoD, $35M NASA, $25M DHS, $10M others; head of the agency; which contract types; MAC base contracts exempt but orders and BPAs not; applicability to solicitations on/after 2026-07-15 and existing contracts with 18+ months left).
2. Every section number and cite (16.102(b), 16.104, 16.305, 16.505, 16.506-16.508, the order-protest threshold $35M vs $25M for DoD/NASA/Coast Guard, 19.111-2 citing 16.505(a)(10)(i)). A wrong cite is the worst defect on this page.
3. Any "before" or "after" that says more than the text says, or a "removed"/"new" claim that is really a move or a rewording.
4. The DoD deviation dates (2026-O0045 signed 2026-02-20, effective 2026-03-16; Rev 1 dated 2026-07-15, effective immediately) and `codified` (FAC 2026-01, effective 2026-03-13).
5. Whether any URL in sourceUrls does not support the claim it is attached to.
Then briefly: anything in headline/subhead/description that overstates.

For each finding: the change id or field, what the page says, what the source says (quote, with URL), the fix. Rank P0 (wrong legal fact or cite), P1 (overstated or unsupported), P2 (wording, missing nuance). If a card checks out, list its id as verified in one line; do not pad. Say plainly which sources you could not open.

---
## src/content/far-parts/part-16.json
{
  "part": 16,
  "title": "Types of Contracts",
  "comparedOn": "2026-12-11",
  "headline": "Part 16, rewritten. Fixed-price is the default, and other contract types above set dollar lines need the agency head's sign-off.",
  "subhead": "The current rule and the rewrite, side by side: the E.O. 14402 justification, its thresholds, and the section numbers that now mean something else.",
  "description": "FAR Part 16 (Types of Contracts) under the Revolutionary FAR Overhaul (RFO): 15 changes for small federal contractors and proposal managers, side by side with the current federal acquisition rule, including the E.O. 14402 fixed-price default, the $10 million to $100 million justification thresholds for cost-type, T&M and labor-hour work, renumbered sections, and DoD's class deviation.",
  "shortVersion": [
    "Fixed-price is now written in as the default and preferred contract type (16.102(b)). A cost-type, T&M, labor-hour or FFP level-of-effort contract or order valued at or above $100 million at DoD, $35 million at NASA, $25 million at DHS or $10 million at any other agency needs a written justification approved by the head of the agency (16.104).",
    "Multiple-award base contracts are exempt, but task orders, delivery orders and BPAs under them are not. The FAR Council's June 25, 2026 guidance applies the justification to solicitations issued on or after July 15, 2026, and to existing contracts and orders with at least 18 months left, including options, on that date.",
    "Section numbers moved. 16.104, 16.305 and 16.505 now point at different rules, the ordering rules are split across 16.506 to 16.508, and the order protest threshold for DoD, NASA and the Coast Guard reads $35 million instead of $25 million.",
    "Until a final rule takes effect, the rewrite reaches a contract only through an agency's class deviation and the clauses in that contract. The status line above shows where the formal rulemaking stands."
  ],
  "codified": {
    "fac": "2026-01",
    "effective": "2026-03-13",
    "sourceUrl": "https://www.acquisition.gov/far/part-16"
  },
  "modelTextUpdates": [
    {
      "date": "2025-09-30",
      "what": "Model deviation text for Part 16 published (deviation guide issuance date).",
      "sourceUrl": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide"
    },
    {
      "date": "2026-07-01",
      "what": "Model text updated to implement E.O. 14402: new 16.104 justification for covered contracts and orders, fixed-price stated as the default and preferred type at 16.102(b), justification cross-references added to the FFP level-of-effort, cost-reimbursement, incentive, award-fee, T&M and letter contract sections, and \"or a designee\" removed from 16.603-3. The FAR Council's June 25, 2026 memo asked agencies to update their Part 16 and 52 deviations by July 15, 2026.",
      "sourceUrl": "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
    }
  ],
  "dod": {
    "deviation": "2026-O0045",
    "signed": "2026-02-20",
    "effective": "2026-03-16",
    "revisionDate": "2026-07-15",
    "revisionSummary": "Revision 1, signed 2026-07-15 and effective immediately, supersedes the February 20, 2026 deviation for FAR Part 16 and DFARS Part 216. It adds E.O. 14402 to what the deviation implements, with DoD submission steps for justifications at PGI 216.104-70 (an existing covered contract with at least 18 months left as of July 15, 2026 needs an approved justification by July 15, 2027). It uses the DFARS 206.104 approval authorities for exceptions to fair opportunity in place of the FAR's, and its DFARS 216.507-5(c) provides postaward debriefings for orders of $15 million or more.",
    "sourceUrl": "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
  },
  "changes": [
    {
      "id": "eo-14402-justification-thresholds",
      "topic": "A head-of-agency justification for non-fixed-price contracts at set dollar thresholds",
      "subpart": "16.1",
      "before": "No such requirement. Current 16.104 is \"Factors in selecting contract types\", a list of twelve factors from price competition to acquisition history. A cost-reimbursement contract needs a written acquisition plan approved and signed at least one level above the contracting officer (16.301-2(b), 16.301-3(a)).",
      "after": "New 16.104, \"Executive Order 14402 justification for covered contracts and orders.\" A covered contract or order is one that is other than fixed-price, firm-fixed-price level-of-effort term, or a hybrid with either element (16.104(a)). \"The head of the agency must approve a written justification\" before using one valued at or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for all other agencies (16.104(b), (c)(1)). Approval may be delegated only to the chief acquisition officer or another non-career SES official (16.104(d)(2)), and lasts for the life of the contract or order (16.104(c)(5)). Exceptions: emergency, major disaster or contingency response; research and development; pre-production development for a major system (16.104(e)).",
      "changeType": "new",
      "whatItMeans": "Above the threshold, a cost-type, T&M, labor-hour or FFP level-of-effort award needs sign-off at the top of the agency, not just one level above the contracting officer. Expect longer lead times for these types and more pressure to restructure work as fixed-price. The FAR Council's June 25, 2026 guidance applies the requirement to solicitations issued on or after July 15, 2026, and reaches existing contracts and orders with at least 18 months left, including options, as of that date, with those justifications due by July 15, 2027. At most civilian agencies the line is $10 million, low enough to reach many mid-size services awards.",
      "whoItHits": "Services contractors on cost-type, T&M, labor-hour or level-of-effort work; capture and pricing leads",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf",
        "https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting"
      ]
    },
    {
      "id": "fixed-price-default-stated",
      "topic": "Fixed-price is written in as the default and preferred type",
      "subpart": "16.1",
      "before": "No default type is named. 16.103(b): firm-fixed-price \"shall be used when the risk involved is minimal or can be predicted with an acceptable degree of certainty.\" 16.104(a): under effective price competition, \"a fixed-price contract is ordinarily in the Government's interest.\"",
      "after": "16.102(b): \"Fixed-price contract types are the default and preferred contract types.\" If fixed-price does not fit the whole contract, the contracting officer considers whether a portion can be fixed-price. Firm-fixed-price must be used when risk is minimal or predictable (16.102(c)), and contracting officers should avoid extended use of cost-reimbursement or T&M contracts (16.102(d)).",
      "changeType": "new",
      "whatItMeans": "A default is not a ban. Other types stay available, but the burden shifts: anything other than fixed-price has to be explained, and above the 16.104 thresholds approved at the top. If your approach depends on cost-type or T&M, be ready to show why fixed-price will not work, and consider offering a fixed-price portion. The default covers all fixed-price types, including fixed-price incentive and economic price adjustment, not only firm-fixed-price.",
      "whoItHits": "Capture managers, pricing leads, proposal managers",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/far/part-16",
        "https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting"
      ]
    },
    {
      "id": "orders-under-multiple-award-contracts-covered",
      "topic": "Orders and BPAs under multiple-award contracts are covered even though the base contract is not",
      "subpart": "16.1",
      "before": "Current Part 16 has no contract-type approval at the order level. Orders follow the ordering rules in 16.505.",
      "after": "16.104(e)(1): the justification requirement does not apply to multiple-award contracts. \"However, the justification requirement does apply to task orders, delivery orders, and BPAs under those contracts.\" A single-award indefinite-delivery contract is covered if the estimated total value of known and forecasted covered orders meets the threshold, or its ceiling if it allows only covered orders (16.104(c)(3)). For BPAs the head of the agency decides whether the requirement applies at BPA award or at each order (16.104(c)(4)). A hybrid is measured on its non-fixed-price portion (16.104(c)(2)).",
      "changeType": "new",
      "whatItMeans": "Holding a T&M or cost-type lane on a multiple-award vehicle does not settle the question. Each covered order at or above the agency's threshold needs its own approved justification. Expect more orders competed as fixed-price, or as fixed-price line items alongside a smaller T&M portion. The FAR Council guidance says assisted acquisitions use the requesting (funding) agency's threshold.",
      "whoItHits": "IDIQ, GWAC and BPA holders with T&M, labor-hour or cost-type ordering lanes",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
      ]
    },
    {
      "id": "section-numbers-collide",
      "topic": "Familiar section numbers now point at different rules",
      "subpart": "16.0",
      "before": "16.102 Policies; 16.103 Negotiating contract type; 16.104 Factors in selecting contract types; 16.204 Fixed-price incentive contracts; 16.205 Prospective price redetermination; 16.206 Fixed-ceiling-price with retroactive price redetermination; 16.207 Firm-fixed-price, level-of-effort term; 16.304 Cost-plus-incentive-fee; 16.305 Cost-plus-award-fee; 16.306 Cost-plus-fixed-fee; 16.402 Formula-type incentives; 16.403 Fixed-price incentive; 16.404 Fixed-price contracts with award fees; 16.505 Ordering; 16.506 Solicitation provisions and contract clauses.",
      "after": "16.102 Negotiating contract type; 16.103 Documenting contract type; 16.104 Executive Order 14402 justification; 16.204 Prospective price redetermination; 16.205 Fixed-ceiling-price with retroactive price redetermination; 16.206 Firm-fixed-price, level-of-effort term; no 16.207; 16.304 Cost-plus-fixed-fee; 16.305 Contract clauses; no 16.306; 16.402 Award-fee; 16.403 Formula-type incentives; 16.404 Fixed-price incentive; 16.405 Cost-plus-incentive-fee; 16.505 Solicitation provisions and contract clauses; 16.506 Postaward procedures for placement of orders.",
      "changeType": "renumbered",
      "whatItMeans": "This is the citation trap in Part 16. \"FAR 16.104\" is a list of selection factors today and a head-of-agency approval rule under the rewrite. \"16.305\" is cost-plus-award-fee today and the contract clauses section in the rewrite. \"16.505\" is the ordering rules today and solicitation provisions in the rewrite. A pricing narrative, teaming agreement or SOP that cites these by number can point at the wrong rule depending on which text governs the contract. Cite by section title and version.",
      "whoItHits": "Proposal writers, contracts managers, anyone maintaining templates or SOPs",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "id": "tm-labor-hour-justification-added",
      "topic": "T&M and labor-hour: same limits, plus the new justification",
      "subpart": "16.6",
      "before": "16.601(d): a T&M contract may be used only if the contracting officer executes a D&F that no other contract type is suitable, signed before the base period and each option, approved by the head of the contracting activity when base plus options exceed three years, and the contract or order includes a ceiling price the contractor exceeds at its own risk. 16.602 applies the same conditions to labor-hour.",
      "after": "The same conditions, split into 16.601-1 to 16.601-5. 16.601-3 adds \"(b) The agency head approves a justification if required by 16.104.\" 16.602 still applies 16.601-2 and 16.601-3 to labor-hour. 16.201 states: \"Time-and-materials contracts and labor-hour contracts are not fixed-price contracts.\"",
      "changeType": "expanded",
      "whatItMeans": "The three-year approval by the head of the contracting activity and the ceiling price are unchanged, so day-to-day T&M administration looks the same. What changes is the gate above the threshold. The 16.201 sentence closes off any argument that T&M with fixed hourly rates counts as fixed-price for the executive order. At DoD, the revised DFARS 216.601-370 keeps its own D&F approval levels, including the senior contracting official for a T&M or labor-hour D&F above $1 million.",
      "whoItHits": "Services firms on T&M and labor-hour contracts and orders",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
      ]
    },
    {
      "id": "incentive-award-fee-justification",
      "topic": "Incentive and award-fee contracts: D&F unchanged, justification added, award fee gathered into one section",
      "subpart": "16.4",
      "before": "16.401(d): a D&F signed by the head of the contracting activity is completed for all incentive- and award-fee contracts. Award-fee rules sit in 16.401(e); fixed-price award fee at 16.404; cost-plus-incentive-fee at 16.405-1; cost-plus-award-fee at 16.405-2.",
      "after": "The D&F signed by the head of the contracting activity stays (16.401-2(a)). New 16.401-2(b): cost-reimbursement incentive contracts need the 16.104 justification if required; \"Fixed-price incentive contracts based solely on factors other than cost, do not require a justification.\" Award fee moves into a new 16.402 (16.402-1 application, 16.402-2 limitations, 16.402-3 fixed-price award fee, 16.402-4 cost-plus-award-fee). 16.402-2(a) requires the 16.104 justification for award-fee contracts except fixed-price award-fee contracts based solely on factors other than cost.",
      "changeType": "expanded",
      "whatItMeans": "A fixed-price contract with a performance or delivery incentive and no cost incentive stays outside the new approval. A fixed-price incentive with a cost share line does not get that express carve-out, and the text does not say whether it counts as other than fixed-price under 16.104, so ask the contracting officer. Cost-plus-incentive-fee and cost-plus-award-fee work above the threshold needs the head-of-agency justification on top of the D&F.",
      "whoItHits": "Contractors on incentive-fee and award-fee contracts, mostly R&D-adjacent and large programs",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
      ]
    },
    {
      "id": "ffp-level-of-effort-cap-removed",
      "topic": "FFP level-of-effort loses its dollar cap but becomes a covered type",
      "subpart": "16.2",
      "before": "16.207-3(d): a firm-fixed-price, level-of-effort term contract may be used only when the contract price is at or below the simplified acquisition threshold, unless approved by the chief of the contracting office.",
      "after": "Renumbered to 16.206. 16.206-3 keeps the three use conditions at (a) to (c) and replaces the dollar limit with \"(d) The agency head approves a justification if required by 16.104.\" 16.104(a)(2) names firm-fixed-price, level-of-effort term as a covered type.",
      "changeType": "removed",
      "whatItMeans": "Below the 16.104 thresholds, a level-of-effort FFP above the simplified acquisition threshold no longer needs the chief of the contracting office to approve it under Part 16. At or above the thresholds it needs the head of the agency. It is fixed-price in name but treated as non-fixed-price for the executive order, so an FFP level-of-effort structure does not avoid the justification.",
      "whoItHits": "Firms doing study, analysis and research support priced as level of effort",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/16.207-3",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
      ]
    },
    {
      "id": "dod-order-protest-threshold-35m",
      "topic": "Order protest threshold for DoD, NASA and the Coast Guard reads $35 million, not $25 million",
      "subpart": "16.5",
      "before": "16.505(a)(10)(i): no protest of an order except on scope, period or maximum value grounds, or an order valued in excess of $10 million for agencies other than DoD, NASA and the Coast Guard (41 U.S.C. 4106(f)), or in excess of $25 million for DoD, NASA or the Coast Guard (10 U.S.C. 3406(f)). Those protests go only to GAO (16.505(a)(10)(ii)).",
      "after": "16.508(a): the same structure, with \"a protest of an order valued in excess of $35 million (10 U.S.C. 3406(f))\" for DoD, NASA or the Coast Guard and $10 million for other agencies. Protests above those values may only be filed with GAO (16.508(b)).",
      "changeType": "narrowed",
      "whatItMeans": "At DoD, NASA and the Coast Guard, an order between $25 million and $35 million cannot be protested at GAO on its merits under the rewrite's text. Both versions cite the same statute for the figure, and GAO's jurisdiction comes from the statute rather than the FAR, so check the current statute before relying on either number. DoD's revised clause 252.216-7010 also uses $35 million.",
      "whoItHits": "Unsuccessful offerors on DoD, NASA and Coast Guard task and delivery orders",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/16.505",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
      ]
    },
    {
      "id": "ordering-rules-split-up",
      "topic": "The 16.505 ordering rules split into 16.506, 16.507 and 16.508",
      "subpart": "16.5",
      "before": "16.505 Ordering holds everything: general ordering rules, fair opportunity at 16.505(b)(1), exceptions at 16.505(b)(2), postaward notices and debriefings above $7.5 million at 16.505(b)(6), the task-order and delivery-order ombudsman at 16.505(b)(8), and protests at 16.505(a)(10).",
      "after": "16.506 Postaward procedures for placement of orders; 16.507 Additional ordering procedures for multiple-award contracts, in bands: 16.507-1 at or below the micro-purchase threshold, 16.507-3 above it to the simplified acquisition threshold, 16.507-4 above that to $7.5 million, 16.507-5 above $7.5 million (with postaward notices and debriefings at 16.507-5(c)), 16.507-6 exceptions, 16.507-7 items peculiar to one manufacturer; 16.508 Protests of orders. The ombudsman moves to 16.507-2(b).",
      "changeType": "renumbered",
      "whatItMeans": "The substance of fair opportunity reads much the same: fair notice above the simplified acquisition threshold, disclosed factors and a debriefing above $7.5 million, no formal evaluation plans or scoring required, and the ordering process is not subject to the Part 6 competition rules. But every debriefing request, ombudsman complaint and protest analysis that cites 16.505 needs the new number. The rewrite also points contracting officers to the Periodic Table of Acquisition Innovations for ordering ideas, as a resource rather than a rule.",
      "whoItHits": "Multiple-award contract holders, proposal managers, anyone requesting order debriefings",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "id": "on-ramps-off-ramps-new",
      "topic": "On-ramps and off-ramps for multiple-award contracts are written in",
      "subpart": "16.5",
      "before": "No on-ramp, off-ramp or open season provision appears in current Part 16.",
      "after": "16.504-4 On-ramps and off-ramps: solicitations and contracts may provide for adding contractors and increasing maximum quantities during open seasons, and for removing contractors for underperformance, for failure to participate in competitions, or at the awardee's request, to \"maintain a current, competitive, and innovative pool of vendors.\"",
      "changeType": "new",
      "whatItMeans": "Missing the initial award on a vehicle with an on-ramp is no longer the end of the road. Off-ramps cut the other way: a holder that stops bidding on orders, or underperforms, can be removed. Read the vehicle's on-ramp and off-ramp terms before treating an award as a long-term asset. The proposed rule would add Alternates I and II to 52.216-22 to set off-ramp cancellation terms.",
      "whoItHits": "Small businesses chasing or holding IDIQ and GWAC seats",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/far/part-16",
        "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and"
      ]
    },
    {
      "id": "permissive-contract-type-selection",
      "topic": "Unlisted contract types and offeror-proposed types are allowed",
      "subpart": "16.1",
      "before": "16.102(b): \"Contract types not described in this regulation shall not be used, except as a deviation under subpart 1.4.\"",
      "after": "16.101(a): contract types not described in the regulation may be used if they serve the Government's best interests and no statute or regulation prohibits them, following agency procedures. 16.102(a): contracting officers may let offerors propose alternative contract types. The rewrite's 52.216-1 carries an Alternate I: \"Offerors may propose an alternative contract type.\"",
      "changeType": "expanded",
      "whatItMeans": "If a solicitation includes 52.216-1 Alternate I, you can propose a different contract type, for example a fixed-price structure for work the agency planned as T&M. Under a fixed-price default that is a real lever. The proposed rule's preamble describes the shift as moving contract type selection \"from a restrictive to a permissive framework.\"",
      "whoItHits": "Capture and pricing leads, proposal managers",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and"
      ]
    },
    {
      "id": "letter-contract-designee-removed",
      "topic": "Letter contracts: the head of the contracting activity decides, with no designee",
      "subpart": "16.6",
      "before": "16.603-3: a letter contract may be used only after \"the head of the contracting activity or a designee\" determines in writing that no other contract is suitable.",
      "after": "16.603-3: \"A letter contract may be used only after the head of the contracting activity determines in writing\" that no other contract is suitable. The words \"or a designee\" were struck in the June 2026 E.O. 14402 changes, which also added that the agency head must approve a justification if 16.104 requires one. Definitization within 180 days or before 40 percent of the work, and the 50 percent liability cap, carry over at 16.603-2.",
      "changeType": "narrowed",
      "whatItMeans": "Letter contracts get harder to issue: the written determination sits with the head of the contracting activity by name, and a covered letter contract above the threshold also needs head-of-agency approval. If you are asked to start work under a letter contract, expect more lead time. Part 16 does not say whether general agency delegation rules still let the head of the contracting activity hand this off.",
      "whoItHits": "Contractors supporting urgent starts and undefinitized work",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/16.603-3",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
      ]
    },
    {
      "id": "contract-type-documentation-rekeyed",
      "topic": "Extra contract-type analysis now keyed to other than fixed-price",
      "subpart": "16.1",
      "before": "16.103(d): each contract file documents why the type was selected; for other than firm-fixed-price contracts it adds why that type was used and the steps planned to move toward firm-fixed-price. Exempt: fixed-price simplified acquisitions, firm-fixed-price contracts other than major systems or research and development, and the set-aside portion of sealed bid partial set-asides.",
      "after": "16.103 Documenting contract type: the added analysis applies \"For other than a fixed-price contract\", and the transition goal is fixed-price rather than firm-fixed-price (16.103(a)(5)). The sealed bid partial set-aside exemption is dropped (16.103(b)). The 16.104 justification must include the 16.103 information (16.104(d)(1)).",
      "changeType": "narrowed",
      "whatItMeans": "A fixed-price incentive or fixed-price with economic price adjustment award no longer triggers the extended why-not-firm-fixed-price analysis. Cost-type, T&M and labor-hour still do, and that analysis now feeds the head-of-agency justification. Expect contracting officers to ask how you would move the work to fixed-price on the follow-on.",
      "whoItHits": "Incumbents on cost-type and T&M work facing recompetes",
      "confidence": "high",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
      ]
    },
    {
      "id": "set-aside-dropped-from-fair-opportunity-exceptions",
      "topic": "Small business set-asides of orders are no longer in the Part 16 exception list",
      "subpart": "16.5",
      "before": "16.505(b)(2)(i): the exceptions to fair opportunity include orders set aside for small business under 15 U.S.C. 644(r).",
      "after": "16.507-6(b) lists six exceptions: urgency; unique or highly specialized work; logical follow-on; minimum guarantee; a statute-specified source above the simplified acquisition threshold; and, for DoD, NASA and the Coast Guard, a Part 6 exception. The set-aside is not among them. The rewritten Part 19 covers set-asides of orders at 19.111-2, which says the decision is \"not a basis for protest\" and still points to 16.505(a)(10)(i) for protests otherwise authorized.",
      "changeType": "removed",
      "whatItMeans": "Order set-asides have not disappeared; they sit in Part 19 rather than the Part 16 exception list. Look to 19.111-2 and the vehicle's own terms for whether orders will be set aside. Note the stale cross-reference: 19.111-2 points to 16.505(a)(10)(i), which in the rewritten Part 16 is no longer the protest section; that is now 16.508. Medium confidence because this read rests partly on what the rewritten list leaves out.",
      "whoItHits": "Small businesses on multiple-award vehicles",
      "confidence": "medium",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19"
      ]
    },
    {
      "id": "proposed-rule-renumbers-again",
      "topic": "The proposed rule renumbers the subparts a second time",
      "subpart": "16.0",
      "before": "Current FAR and the model deviation text: 16.5 Indefinite-Delivery Contracts; 16.6 Time-and-Materials, Labor-Hour, and Letter Contracts; 16.7 Agreements.",
      "after": "Proposed rule, FAR Case 2026-006 (2026-19160), renumbering table: 16.5 becomes Time-and-Materials and Labor-Hour Contracts; 16.6 becomes Indefinite-Delivery Contracts; letter contracts get their own Subpart 16.7; Agreements move to 16.8. The preamble places on-ramps and off-ramps at 16.604-4 and multiple-award ordering at 16.607.",
      "changeType": "renumbered",
      "whatItMeans": "Three numbering schemes can be in play at once: the codified FAR, the model text agencies adopted by deviation, and whatever a final rule settles on. A citation update made now to model-text numbers such as 16.507 or 16.508 may need redoing when a final rule takes effect. Cite by section title as well as number. Medium confidence because this rests on the preamble, and the proposed text is not final.",
      "whoItHits": "Anyone maintaining templates, SOPs or training keyed to Part 16 numbers",
      "confidence": "medium",
      "sourceUrls": [
        "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    }
  ],
  "unchanged": [
    {
      "topic": "No cost-reimbursement for commercial products or services",
      "detail": "Cost-reimbursement contracts still may not be used to buy commercial products and commercial services. The text and the section number are the same.",
      "currentCite": "16.301-3(b)",
      "rfoCite": "16.301-3(b)",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "topic": "Cost-type basics below the threshold",
      "detail": "A cost-reimbursement contract still needs a written acquisition plan approved at least one level above the contracting officer, an adequate accounting system (the rewrite says one that can segregate, accumulate and allocate costs), and enough Government resources to manage the contract.",
      "currentCite": "16.301-3(a)",
      "rfoCite": "16.301-3(a)",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "topic": "Award-fee protections for the Government stay",
      "detail": "Rollover of unearned award fee is still prohibited, and award fee still cannot be earned when performance is below satisfactory. The rules move from 16.401(e) into the new award-fee section.",
      "currentCite": "16.401(e)",
      "rfoCite": "16.402-2",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "topic": "Single-award IDIQ limit stays at $150 million",
      "detail": "A task or delivery order contract estimated to exceed $150 million still may not go to a single source unless the head of the agency determines in writing that one of the listed conditions applies.",
      "currentCite": "16.504(c)",
      "rfoCite": "16.504-3(a)(4)",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "topic": "Approval levels for exceptions to fair opportunity",
      "detail": "Same dollar ladder: the contracting officer's certification up to $900,000, the advocate for competition up to $20 million, the head of the contracting activity or a designee up to $90 million ($150 million for DoD, NASA and the Coast Guard), and the senior procurement executive above that. DoD's Revision 1 deviation substitutes the DFARS 206.104 approval authorities.",
      "currentCite": "16.505(b)(2)",
      "rfoCite": "16.507-6",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
      ]
    },
    {
      "topic": "Letter contract definitization and liability limits",
      "detail": "Definitization is still due within 180 days of the letter contract or before 40 percent of the work is complete, and the Government's maximum liability still may not exceed 50 percent of the estimated cost of the definitive contract unless the approving official allows more.",
      "currentCite": "16.603-2",
      "rfoCite": "16.603-2",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    },
    {
      "topic": "Cost-plus-a-percentage-of-cost is still prohibited",
      "detail": "The prohibition survives, moving from 16.102(c) to 16.101(b).",
      "currentCite": "16.102(c)",
      "rfoCite": "16.101(b)",
      "sourceUrls": [
        "https://www.acquisition.gov/far/part-16",
        "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
      ]
    }
  ],
  "actions": [
    {
      "action": "List every cost-type, T&M, labor-hour and FFP level-of-effort contract or order you hold with 18 months or more left, including options, as of July 15, 2026, and ask each contracting officer whether a 16.104 justification is in work. The FAR Council guidance says those justifications should be issued by July 15, 2027.",
      "changeId": "eo-14402-justification-thresholds"
    },
    {
      "action": "On each new pursuit near or above the agency's threshold, price a fixed-price option or a fixed-price portion alongside your preferred structure.",
      "changeId": "fixed-price-default-stated"
    },
    {
      "action": "On IDIQs and BPAs, check each T&M or cost-type order opportunity against the agency's threshold. The base vehicle's exemption does not cover the order.",
      "changeId": "orders-under-multiple-award-contracts-covered"
    },
    {
      "action": "Search proposal templates, teaming agreements and SOPs for 16.104, 16.204 to 16.207, 16.304 to 16.306, 16.402 to 16.405 and 16.505, and stamp each hit with the version you mean.",
      "changeId": "section-numbers-collide"
    },
    {
      "action": "Re-point order debriefing requests, ombudsman complaints and protest checklists from 16.505 to 16.507-5(c), 16.507-2(b) and 16.508.",
      "changeId": "ordering-rules-split-up"
    },
    {
      "action": "Read each multiple-award vehicle's on-ramp and off-ramp terms, and track your order participation if inactive holders can be removed.",
      "changeId": "on-ramps-off-ramps-new"
    },
    {
      "action": "Where a solicitation carries 52.216-1 Alternate I, consider proposing a fixed-price structure for work the agency planned as T&M or cost-type.",
      "changeId": "permissive-contract-type-selection"
    }
  ],
  "agencyDates": [
    {
      "agency": "Department of Defense",
      "short": "DoD",
      "date": "2026-03-16",
      "basis": "effective",
      "sourceUrl": "https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-16.pdf"
    }
  ],
  "faq": [
    {
      "q": "Is fixed-price now the required default, and from when?",
      "a": "It is the default, not a requirement. The rewritten 16.102(b) says fixed-price contract types \"are the default and preferred contract types\"; other types remain available with documentation and, at or above the 16.104 thresholds, an approved justification. The source is E.O. 14402, signed April 30, 2026. The model text was updated July 1, 2026, the FAR Council asked agencies to update their Part 16 and 52 deviations by July 15, 2026, and its guidance applies the justification to solicitations issued on or after July 15, 2026. The codified FAR (FAC 2026-01) has no default statement, so the rule reaches your contract only through your agency's class deviation and the clauses in your contract."
    },
    {
      "q": "What approval is needed for a cost-type contract, and at what dollar thresholds?",
      "a": "At any value: a written acquisition plan approved at least one level above the contracting officer, an adequate accounting system, and enough Government resources to manage it; cost-type is never allowed for commercial products or services (16.301-3). At or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for any other agency, the head of the agency must also approve a written justification before use, delegable only to the chief acquisition officer or another non-career SES official (16.104). The same thresholds apply to T&M, labor-hour and FFP level-of-effort. Incentive- and award-fee contracts still need a D&F signed by the head of the contracting activity, and T&M still needs that official's approval when base plus options exceed three years."
    },
    {
      "q": "What changed between the old and new Part 16?",
      "a": "Four things matter most. Fixed-price is stated as the default, and other-than-fixed-price contracts and orders above set thresholds need a head-of-agency justification, including orders under multiple-award contracts. Section numbers moved, so 16.104, 16.305 and 16.505 now point at different rules and the ordering rules sit at 16.506 to 16.508. On-ramps and off-ramps are written in for multiple-award contracts. And some limits loosened or shifted: the simplified acquisition threshold cap on FFP level-of-effort is gone, unlisted contract types are allowed, and the DoD, NASA and Coast Guard order protest threshold reads $35 million. This comparison uses the model deviation text as posted on acquisition.gov on 2026-12-11, which includes the July 1, 2026 update."
    },
    {
      "q": "Do contracts already awarded need a justification?",
      "a": "Possibly. The FAR Council's June 25, 2026 guidance applies the 16.104 requirement to existing contracts or orders whose remaining period of performance, including all options, is at least 18 months as of July 15, 2026, and says those justifications should be issued no later than July 15, 2027. DoD's revised PGI 216.104-70 says an approved justification is required by July 15, 2027 for those contracts. Separately, E.O. 14402 directed each agency head to review the agency's ten largest non-fixed-price contracts within 90 days and seek to modify or renegotiate them. Ask your contracting officer whether your contract is in scope."
    },
    {
      "q": "Did anything change for protests of task and delivery orders?",
      "a": "The protest rules moved from 16.505(a)(10) to 16.508. The civilian threshold stays at $10 million, but the figure for DoD, NASA and the Coast Guard reads $35 million in the rewrite against $25 million in the current FAR. Protests above the thresholds still go only to GAO. The rewritten Part 19 adds that a decision to set aside an order, or not, is not a basis for protest."
    }
  ],
  "sources": [
    {
      "name": "Current FAR Part 16, acquisition.gov (FAC 2026-01, effective 2026-03-13)",
      "url": "https://www.acquisition.gov/far/part-16"
    },
    {
      "name": "Current FAR 16.505, Ordering",
      "url": "https://www.acquisition.gov/far/16.505"
    },
    {
      "name": "Current FAR 16.207-3, FFP level-of-effort limitations",
      "url": "https://www.acquisition.gov/far/16.207-3"
    },
    {
      "name": "Current FAR 16.603-3, Letter contract limitations",
      "url": "https://www.acquisition.gov/far/16.603-3"
    },
    {
      "name": "FAR overhaul model deviation text, Part 16",
      "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
    },
    {
      "name": "FAR part deviation guide index (Part 16 issuance and update dates, agency deviations)",
      "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide"
    },
    {
      "name": "FAR overhaul model deviation text, Part 19 (19.111-2 set-asides of orders)",
      "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19"
    },
    {
      "name": "FAR Council memo, Agency Implementation of Executive Order 14402 (June 25, 2026), with model deviation text",
      "url": "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
    },
    {
      "name": "E.O. 14402, Promoting Efficiency, Accountability, and Performance in Federal Contracting (signed 2026-04-30, 91 FR 24325, 2026-05-05)",
      "url": "https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting"
    },
    {
      "name": "Proposed rule, FAR Parts 16, 17 and 35, FAR Case 2026-006 (2026-19160, published 2026-09-18, comments closed 2026-10-19)",
      "url": "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and"
    },
    {
      "name": "DoD class deviation 2026-O0045 Rev 1, FAR Part 16 and DFARS Part 216 (signed 2026-07-15)",
      "url": "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
    },
    {
      "name": "DoD class deviation 2026-O0045, FAR Part 16 and DFARS Part 216 (signed 2026-02-20, effective 2026-03-16)",
      "url": "https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-16.pdf"
    },
    {
      "name": "DoD FAR overhaul class deviations list",
      "url": "https://www.acq.osd.mil/dpap/dars/dfars_far_overhaul_class_deviations.html"
    }
  ]
}
</stdin>
codex
I’ll check the cited primary sources, starting with the executive order’s scope and approvals, then the section numbers and deviation dates. I’ll distinguish factual errors from claims I can’t verify because a source won’t open.
web search: 
web search: https://www.acquisition.gov/far/part-16
web search: 
web search: site.acquisition.gov "14402" "16.104" ...
web search: 
web search: 
web search: 
web search: 
codex
The thresholds and main model-text citations check out. I found an applicability omission: the June 25 guidance also covers solicitations issued before July 15 whose awards were still pending. I’m checking the protest language and DoD attachments next; the direct DoD PDF link has failed so far.
web search: 
web search: '19.111-2 Set-asides.'
web search: 
web search: 
web search: 
web search: 
web search: 
web search: site.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/ "2026-O0045" "216.104" ...
web search: 
web search: "2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf" ...
exec
"C:\\windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$response = Invoke-WebRequest -Uri '"'https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf' -UseBasicParsing; "'$response.StatusCode; $response.Headers['"'Content-Type']; "'$response.RawContentLength' in C:\Users\aaron\OneDrive\Mojo
 succeeded in 323ms:
Invoke-WebRequest : Unable to connect to the remote server
At line:2 char:13
+ $response = Invoke-WebRequest -Uri 'https://www.acq.osd.mil/dpap/dars ...
+             ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Net.HttpWebRequest:HttpWebRequest) [Invoke-WebRequest], WebExc 
   eption
    + FullyQualifiedErrorId : WebCmdletWebResponseException,Microsoft.PowerShell.Commands.InvokeWebRequestCommand
 
Cannot index into a null array.
At line:2 char:191
+ ... sing; $response.StatusCode; $response.Headers['Content-Type']; $respo ...
+                                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : NullArray
 

web search: 
web search: https://acqweb.staging.acqebiz.mil/dpap/dars/dfars_far_overhaul_class_deviations.html
web search: 
web search: site.acq.osd.mil "2026-O0045_Rev_1" "216.507-5" ...
codex
The section mappings mostly check out, including the stale Part 19 protest cross-reference. Two substantive issues have surfaced: Part 16 still expressly addresses small-business order set-asides at 16.507-6(c), and the $35 million protest threshold was already enacted by statute in 2024. The page needs to distinguish that statutory change from the rewrite’s text.
web search: 
web search: site.acquisition.gov/far "1.108" "delegable" ...
web search: 
web search: https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf?x=1
web search: 
web search: 
web search: 
web search: https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm
web search: 
web search: 'Each authority'
web search: 
web search: 'not a basis for protest'
codex
The letter-contract card overstates the effect of deleting “or a designee”: the RFO’s general convention still permits delegation unless expressly prohibited. I also found “head of the contracting activity” where the approval ladder says “head of the procuring activity.” I’m consolidating the findings and the remaining DoD verification gaps.
web search: 
web search: https://www.acquisition.gov/far/16.601
web search: 
web search: 
web search: 
web search: site.acq.osd.mil/dpap/dars/dfars_far_overhaul_class_deviations.html "2026-O0045" "15 July 2026" ...
codex
I would hold publication for the P0 corrections below. The principal section mappings are accurate; the larger problems are approval timing, delegation, and claims that turn a textual difference into a new legal restriction. Reviewed only the supplied JSON.

1. **P0 — `eo-14402-justification-thresholds`, `shortVersion[1]`, FAQ 1 and 4: incomplete applicability and approval timing.**  
   **Page:** Covers solicitations issued on/after July 15 and existing awards with 18 months remaining; describes approval as needed before using the contract.  
   **Source:** The June 25 memo also covers earlier solicitations with awards still pending. For solicitations issued on/after July 15, approval “**Must be approved prior to the release of the solicitation**.” Earlier solicitations resulting in awards on/after July 15 fall under its July 15, 2027 issuance timetable. [Council guidance, p. 3](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf).  
   **Fix:** Add the pending-award category and expressly state **approval before solicitation issuance** for new solicitations. Preserve the distinction between the memo’s mandatory pre-solicitation approval and its “should” deadline for transitional cases.

2. **P0 — `orders-under-multiple-award-contracts-covered.before`: existing order approvals incorrectly denied.**  
   **Page:** “Current Part 16 has no contract-type approval at the order level.”  
   **Source:** Current 16.601(d) expressly addresses a T&M “**contract or order**” and requires HCA approval when base plus options exceed three years. [Current 16.601(d)](https://www.acquisition.gov/far/16.601).  
   **Fix:** “Current Part 16 has no equivalent E.O. 14402 threshold-based agency-head justification for covered orders; existing contract-type D&Fs and approvals still apply.”

3. **P0 — `unchanged`, “Approval levels for exceptions to fair opportunity”: wrong approving official.**  
   **Page:** Names the **head of the contracting activity** for the $20 million–$90 million/$150 million band.  
   **Source:** Current 16.505(b)(2)(ii)(C)(3)(i) says “**The head of the procuring activity placing the order**.” Model 16.507-6(e)(3)(i) uses the same official. [Current 16.505](https://www.acquisition.gov/far/16.505).  
   **Fix:** Replace “contracting” with **“procuring.”** Also qualify “or a designee”: the text specifies military rank/civilian grade qualifications and permits approval by the higher official.

4. **P0 — `letter-contract-designee-removed`: deletion does not establish nondelegability.**  
   **Page:** “with no designee”; says the determination sits with the HCA personally and letter contracts consequently become harder to issue.  
   **Source:** RFO 1.107(b) states: “**Each authority is delegable unless specifically stated otherwise.**” Deleting express designee language does not itself expressly prohibit delegation. [RFO Part 1, 1.107(b)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1).  
   **Fix:** Retain the literal deletion, but remove the personal-approval conclusion and predicted delay. Say delegation remains subject to the general FAR convention and applicable agency restrictions. Add this source to the card.

5. **P1 — `dod-order-protest-threshold-35m`, `shortVersion[2]`, FAQ 3 and 5: textual correction presented as newly narrowed jurisdiction.**  
   **Page:** Correctly reports $25 million in the posted current FAR and $35 million in the model, but labels the change `narrowed` and describes lost protest rights under the rewrite.  
   **Source:** Congress already changed the statutory threshold in **2024**. Section 885(f) substituted $35 million for $25 million; the law was approved December 23, 2024. Current 10 U.S.C. 3406(f)(1)(B) permits “**a protest of an order valued in excess of $35,000,000**.” [Enacted law](https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm), [U.S. Code](https://uscode.house.gov/us/usc/119-120/t10/s3406/).  
   **Fix:** Describe **alignment with an already-amended statute**, rather than a new RFO restriction. Replace “check the current statute” with the verified statutory position, and add these primary sources. Also limit “Those protests go only to GAO” to value-based protests; the statutory exclusive-jurisdiction provision addresses paragraph (1)(B), not the separate scope/period/maximum-value exception.

6. **P1 — `shortVersion[3]`, FAQ 1: clauses are incorrectly made a prerequisite for applicability.**  
   **Page:** The rewrite reaches a contract “only through an agency’s class deviation **and the clauses in that contract**.”  
   **Source:** Acquisition approvals govern agency conduct independently of contractual promises. Current 1.602-1(b) requires compliance before contracting, expressly “**including clearances and approvals**.” [Current 1.602-1](https://www.acquisition.gov/far/1.602-1).  
   **Fix:** “Agency deviations and their applicability instructions govern the acquisition process; incorporated clauses govern contractual obligations.” An absent clause does not dispense with an applicable approval requirement.

7. **P1 — `set-aside-dropped-from-fair-opportunity-exceptions`: overlooks the immediately following paragraph.**  
   **Page:** Treats the omission from the six-item list as removal and directs readers to Part 19 instead.  
   **Source:** Model 16.507-6(c), “**Small business considerations**,” expressly preserves order set-aside/reserve authority and exempts it from paragraphs (d)–(f). [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
   **Fix:** Classify as **reorganized**, cite paragraph (c), and remove the inference-from-omission rationale. **The reported stale cross-reference in 19.111-2(a)(2) is real** and should remain identified. [RFO Part 19](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19).

8. **P1 — `incentive-award-fee-justification.whatItMeans`: overstates classification uncertainty.**  
   **Page:** Says the text does not say whether a fixed-price incentive with cost sharing counts as other than fixed-price.  
   **Source:** Model 16.404(a) expressly says: “**A fixed-price incentive contract is a fixed-price contract**.” [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
   **Fix:** State that classification. If retaining a caution about the narrower express exemption in 16.401-2(b)(2), describe the apparent interpretive tension and seek agency clarification; do not describe the model as silent.

9. **P1 — `shortVersion[0]`, FAQ 2, `ffp-level-of-effort-cap-removed.whatItMeans`: threshold summaries omit material exceptions.**  
   **Page:** Categorically says covered awards at/above the thresholds need approval. The LOE card repeats this despite targeting research-related work.  
   **Source:** The E.O. expressly excepts contracts that “**involve research and development or pre-production development**”; the implementing guidance also identifies emergency/major-disaster/contingency exceptions. [E.O. 14402, §2(b)(iv)](https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting).  
   **Fix:** Add **“unless a 16.104(e) exception applies.”** For hybrid awards, specify that the covered portion determines threshold applicability. The LOE cap removal itself checks out.

10. **P2 — `on-ramps-off-ramps-new`: misses the longer-vehicle qualification and understates existing model implementation.**  
    **Page:** Describes permissive on-ramps and attributes cancellation alternates to the proposed rule.  
    **Source:** Model 16.504-5(h)(3) begins “**If the ordering period exceeds five years**” and requires on-ramps absent a documented contrary determination. Model 16.505(e)(1)–(2) already prescribes the two cancellation alternates. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
    **Fix:** Add that qualification and identify the alternates as already prescribed by the model.

11. **P2 — `letter-contract-designee-removed.after` and unchanged letter-contract item: incomplete deadline statement.**  
    **Page:** “within 180 days or before 40 percent” omits which controls.  
    **Source:** 16.603-2(c) says “**whichever occurs first**” and permits an additional period in extreme cases under agency procedures. [Current 16.603-2](https://www.acquisition.gov/far/16.603-2).  
    **Fix:** Add both qualifications. In the card’s 50% liability statement, preserve the advance-approval exception already acknowledged in the unchanged item.

**Verified change cards without separate findings:** `fixed-price-default-stated`; `section-numbers-collide`; `ordering-rules-split-up`; `permissive-contract-type-selection`; `contract-type-documentation-rekeyed`; `proposed-rule-renumbers-again`.

`tm-labor-hour-justification-added`: FAR comparison verified; its Revision 1-specific DoD assertion remains unverified for the access reason below.

The **$100M/$35M/$25M/$10M thresholds, covered-type definition, limited approval delegation, multiple-award-base exemption, and existing-award 18-month test** match the implementing text, subject to the findings above. The E.O. itself says **exceeds**, whereas the implementing text says **at or above**; attribute the inclusive boundary to the implementation. [Council guidance](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf), [E.O.](https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting).

`codified` matches the current page header: **FAC 2026-01, effective March 13, 2026**. Both `modelTextUpdates` dates match the deviation index. **P2 source attachment issue:** the June 25 PDF supports the changes but does not establish the **July 1 posting date**; attach the index to that date claim. [Current FAR](https://www.acquisition.gov/far/part-16), [deviation index](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide).

`agencyDates[0].date` and `dod.effective` are directly supported: the original memo says “**Effective March 16, 2026**.” [Original DoD deviation](https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-16.pdf).

**Sources I could not open:** the cited **DoD Revision 1 PDF** and the **DoD overhaul deviation-list page** failed direct retrieval. Indexed primary-source results identify Revision 1 as July 15, 2026, but I could not independently verify its immediate effectiveness, supersession wording, PGI deadline, substituted approval authorities, revised clause’s $35M figure, or **$15M debriefing assertion**. The accessible original attachment says **$10M** at 216.507-5(c), so it cannot validate that Revision 1 claim. I also could not independently read the original February 20 signature date. These are verification gaps, not findings that those dates or revision claims are false.

Finally, **headline/description:** qualify the default as being **under the model/as adopted by an agency**, add “covered” and the exception qualification, and include FFP level-of-effort in the description’s type list. The subhead does not materially overstate.
tokens used
181,084
I would hold publication for the P0 corrections below. The principal section mappings are accurate; the larger problems are approval timing, delegation, and claims that turn a textual difference into a new legal restriction. Reviewed only the supplied JSON.

1. **P0 — `eo-14402-justification-thresholds`, `shortVersion[1]`, FAQ 1 and 4: incomplete applicability and approval timing.**  
   **Page:** Covers solicitations issued on/after July 15 and existing awards with 18 months remaining; describes approval as needed before using the contract.  
   **Source:** The June 25 memo also covers earlier solicitations with awards still pending. For solicitations issued on/after July 15, approval “**Must be approved prior to the release of the solicitation**.” Earlier solicitations resulting in awards on/after July 15 fall under its July 15, 2027 issuance timetable. [Council guidance, p. 3](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf).  
   **Fix:** Add the pending-award category and expressly state **approval before solicitation issuance** for new solicitations. Preserve the distinction between the memo’s mandatory pre-solicitation approval and its “should” deadline for transitional cases.

2. **P0 — `orders-under-multiple-award-contracts-covered.before`: existing order approvals incorrectly denied.**  
   **Page:** “Current Part 16 has no contract-type approval at the order level.”  
   **Source:** Current 16.601(d) expressly addresses a T&M “**contract or order**” and requires HCA approval when base plus options exceed three years. [Current 16.601(d)](https://www.acquisition.gov/far/16.601).  
   **Fix:** “Current Part 16 has no equivalent E.O. 14402 threshold-based agency-head justification for covered orders; existing contract-type D&Fs and approvals still apply.”

3. **P0 — `unchanged`, “Approval levels for exceptions to fair opportunity”: wrong approving official.**  
   **Page:** Names the **head of the contracting activity** for the $20 million–$90 million/$150 million band.  
   **Source:** Current 16.505(b)(2)(ii)(C)(3)(i) says “**The head of the procuring activity placing the order**.” Model 16.507-6(e)(3)(i) uses the same official. [Current 16.505](https://www.acquisition.gov/far/16.505).  
   **Fix:** Replace “contracting” with **“procuring.”** Also qualify “or a designee”: the text specifies military rank/civilian grade qualifications and permits approval by the higher official.

4. **P0 — `letter-contract-designee-removed`: deletion does not establish nondelegability.**  
   **Page:** “with no designee”; says the determination sits with the HCA personally and letter contracts consequently become harder to issue.  
   **Source:** RFO 1.107(b) states: “**Each authority is delegable unless specifically stated otherwise.**” Deleting express designee language does not itself expressly prohibit delegation. [RFO Part 1, 1.107(b)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1).  
   **Fix:** Retain the literal deletion, but remove the personal-approval conclusion and predicted delay. Say delegation remains subject to the general FAR convention and applicable agency restrictions. Add this source to the card.

5. **P1 — `dod-order-protest-threshold-35m`, `shortVersion[2]`, FAQ 3 and 5: textual correction presented as newly narrowed jurisdiction.**  
   **Page:** Correctly reports $25 million in the posted current FAR and $35 million in the model, but labels the change `narrowed` and describes lost protest rights under the rewrite.  
   **Source:** Congress already changed the statutory threshold in **2024**. Section 885(f) substituted $35 million for $25 million; the law was approved December 23, 2024. Current 10 U.S.C. 3406(f)(1)(B) permits “**a protest of an order valued in excess of $35,000,000**.” [Enacted law](https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm), [U.S. Code](https://uscode.house.gov/us/usc/119-120/t10/s3406/).  
   **Fix:** Describe **alignment with an already-amended statute**, rather than a new RFO restriction. Replace “check the current statute” with the verified statutory position, and add these primary sources. Also limit “Those protests go only to GAO” to value-based protests; the statutory exclusive-jurisdiction provision addresses paragraph (1)(B), not the separate scope/period/maximum-value exception.

6. **P1 — `shortVersion[3]`, FAQ 1: clauses are incorrectly made a prerequisite for applicability.**  
   **Page:** The rewrite reaches a contract “only through an agency’s class deviation **and the clauses in that contract**.”  
   **Source:** Acquisition approvals govern agency conduct independently of contractual promises. Current 1.602-1(b) requires compliance before contracting, expressly “**including clearances and approvals**.” [Current 1.602-1](https://www.acquisition.gov/far/1.602-1).  
   **Fix:** “Agency deviations and their applicability instructions govern the acquisition process; incorporated clauses govern contractual obligations.” An absent clause does not dispense with an applicable approval requirement.

7. **P1 — `set-aside-dropped-from-fair-opportunity-exceptions`: overlooks the immediately following paragraph.**  
   **Page:** Treats the omission from the six-item list as removal and directs readers to Part 19 instead.  
   **Source:** Model 16.507-6(c), “**Small business considerations**,” expressly preserves order set-aside/reserve authority and exempts it from paragraphs (d)–(f). [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
   **Fix:** Classify as **reorganized**, cite paragraph (c), and remove the inference-from-omission rationale. **The reported stale cross-reference in 19.111-2(a)(2) is real** and should remain identified. [RFO Part 19](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19).

8. **P1 — `incentive-award-fee-justification.whatItMeans`: overstates classification uncertainty.**  
   **Page:** Says the text does not say whether a fixed-price incentive with cost sharing counts as other than fixed-price.  
   **Source:** Model 16.404(a) expressly says: “**A fixed-price incentive contract is a fixed-price contract**.” [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
   **Fix:** State that classification. If retaining a caution about the narrower express exemption in 16.401-2(b)(2), describe the apparent interpretive tension and seek agency clarification; do not describe the model as silent.

9. **P1 — `shortVersion[0]`, FAQ 2, `ffp-level-of-effort-cap-removed.whatItMeans`: threshold summaries omit material exceptions.**  
   **Page:** Categorically says covered awards at/above the thresholds need approval. The LOE card repeats this despite targeting research-related work.  
   **Source:** The E.O. expressly excepts contracts that “**involve research and development or pre-production development**”; the implementing guidance also identifies emergency/major-disaster/contingency exceptions. [E.O. 14402, §2(b)(iv)](https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting).  
   **Fix:** Add **“unless a 16.104(e) exception applies.”** For hybrid awards, specify that the covered portion determines threshold applicability. The LOE cap removal itself checks out.

10. **P2 — `on-ramps-off-ramps-new`: misses the longer-vehicle qualification and understates existing model implementation.**  
    **Page:** Describes permissive on-ramps and attributes cancellation alternates to the proposed rule.  
    **Source:** Model 16.504-5(h)(3) begins “**If the ordering period exceeds five years**” and requires on-ramps absent a documented contrary determination. Model 16.505(e)(1)–(2) already prescribes the two cancellation alternates. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).  
    **Fix:** Add that qualification and identify the alternates as already prescribed by the model.

11. **P2 — `letter-contract-designee-removed.after` and unchanged letter-contract item: incomplete deadline statement.**  
    **Page:** “within 180 days or before 40 percent” omits which controls.  
    **Source:** 16.603-2(c) says “**whichever occurs first**” and permits an additional period in extreme cases under agency procedures. [Current 16.603-2](https://www.acquisition.gov/far/16.603-2).  
    **Fix:** Add both qualifications. In the card’s 50% liability statement, preserve the advance-approval exception already acknowledged in the unchanged item.

**Verified change cards without separate findings:** `fixed-price-default-stated`; `section-numbers-collide`; `ordering-rules-split-up`; `permissive-contract-type-selection`; `contract-type-documentation-rekeyed`; `proposed-rule-renumbers-again`.

`tm-labor-hour-justification-added`: FAR comparison verified; its Revision 1-specific DoD assertion remains unverified for the access reason below.

The **$100M/$35M/$25M/$10M thresholds, covered-type definition, limited approval delegation, multiple-award-base exemption, and existing-award 18-month test** match the implementing text, subject to the findings above. The E.O. itself says **exceeds**, whereas the implementing text says **at or above**; attribute the inclusive boundary to the implementation. [Council guidance](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf), [E.O.](https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting).

`codified` matches the current page header: **FAC 2026-01, effective March 13, 2026**. Both `modelTextUpdates` dates match the deviation index. **P2 source attachment issue:** the June 25 PDF supports the changes but does not establish the **July 1 posting date**; attach the index to that date claim. [Current FAR](https://www.acquisition.gov/far/part-16), [deviation index](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide).

`agencyDates[0].date` and `dod.effective` are directly supported: the original memo says “**Effective March 16, 2026**.” [Original DoD deviation](https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-16.pdf).

**Sources I could not open:** the cited **DoD Revision 1 PDF** and the **DoD overhaul deviation-list page** failed direct retrieval. Indexed primary-source results identify Revision 1 as July 15, 2026, but I could not independently verify its immediate effectiveness, supersession wording, PGI deadline, substituted approval authorities, revised clause’s $35M figure, or **$15M debriefing assertion**. The accessible original attachment says **$10M** at 216.507-5(c), so it cannot validate that Revision 1 claim. I also could not independently read the original February 20 signature date. These are verification gaps, not findings that those dates or revision claims are false.

Finally, **headline/description:** qualify the default as being **under the model/as adopted by an agency**, add “covered” and the exception qualification, and include FFP level-of-effort in the description’s type list. The subhead does not materially overstate.
