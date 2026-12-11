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
session id: 01a2676d-a042-7362-a54d-b85a700c633b
--------
user
Round 2 delta fact-check per the brief at the top. Use web search for the sources.

<stdin>
# Review brief: round 2, DELTA only, FAR Part 16 page data (Honest Echo website)

Triage row: "fixes for a prior review" — review the fix diff only, never the whole file again.

Round 1 (your review) found 11 issues in src/content/far-parts/part-16.json; they are listed below as "ROUND 1 FINDINGS". The builder says it confirmed all 11 against the sources and fixed each, and that it read DoD class deviation 2026-O0045 Revision 1 (https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf) and kept only these claims from it: "revises and supersedes" the Feb 20, 2026 deviation, "Effective immediately", signed 2026-07-15; DFARS 206.104 approval authorities in lieu of FAR 16.507(e); PGI 216.104-70 approval before issuance for solicitations on/after 2026-07-15 and by 2027-07-15 for existing contracts; DFARS 216.507-5(c) debriefings for orders of $15 million or more; 216.601-370 senior contracting official approval above $1 million. It removed the 252.216-7010 "$35 million" line.

Checker and build pass. Use web search to check sources.

Answer:
1. For each round-1 finding: resolved / not resolved / resolved but introduced a new error. One line each, with the quote if not resolved.
2. Any NEW factual error or overstatement in the changed lines (P0 wrong legal fact or cite, P1 overstated/unsupported, P2 wording). Quote source + URL.
3. The DoD Revision 1 claims above: if you can open the PDF now, confirm or refute each; if you still cannot, say so.
Do not re-review unchanged text. Do not pad.

## ROUND 1 FINDINGS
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

## FIX DIFF (pretty-printed JSON, round 1 -> now)
--- part-16.round1.json
+++ part-16.json
@@ -3,12 +3,12 @@
  "title": "Types of Contracts",
  "comparedOn": "2026-12-11",
- "headline": "Part 16, rewritten. Fixed-price is the default, and other contract types above set dollar lines need the agency head's sign-off.",
+ "headline": "Part 16, rewritten. In the model text agencies adopt by deviation, fixed-price is the default, and covered contract types above set dollar lines need the agency head's sign-off.",
  "subhead": "The current rule and the rewrite, side by side: the E.O. 14402 justification, its thresholds, and the section numbers that now mean something else.",
- "description": "FAR Part 16 (Types of Contracts) under the Revolutionary FAR Overhaul (RFO): 15 changes for small federal contractors and proposal managers, side by side with the current federal acquisition rule, including the E.O. 14402 fixed-price default, the $10 million to $100 million justification thresholds for cost-type, T&M and labor-hour work, renumbered sections, and DoD's class deviation.",
+ "description": "FAR Part 16 (Types of Contracts) under the Revolutionary FAR Overhaul (RFO): 15 changes for small federal contractors and proposal managers, side by side with the current federal acquisition rule, including the E.O. 14402 fixed-price default, the $10 million to $100 million justification thresholds for covered cost-type, T&M, labor-hour and FFP level-of-effort work and their exceptions, renumbered sections, and DoD's class deviation.",
  "shortVersion": [
-  "Fixed-price is now written in as the default and preferred contract type (16.102(b)). A cost-type, T&M, labor-hour or FFP level-of-effort contract or order valued at or above $100 million at DoD, $35 million at NASA, $25 million at DHS or $10 million at any other agency needs a written justification approved by the head of the agency (16.104).",
-  "Multiple-award base contracts are exempt, but task orders, delivery orders and BPAs under them are not. The FAR Council's June 25, 2026 guidance applies the justification to solicitations issued on or after July 15, 2026, and to existing contracts and orders with at least 18 months left, including options, on that date.",
-  "Section numbers moved. 16.104, 16.305 and 16.505 now point at different rules, the ordering rules are split across 16.506 to 16.508, and the order protest threshold for DoD, NASA and the Coast Guard reads $35 million instead of $25 million.",
-  "Until a final rule takes effect, the rewrite reaches a contract only through an agency's class deviation and the clauses in that contract. The status line above shows where the formal rulemaking stands."
+  "In the model text, fixed-price is the default and preferred contract type (16.102(b)). A covered contract or order (cost-type, T&M, labor-hour, FFP level-of-effort, or the covered portion of a hybrid) valued at or above $100 million at DoD, $35 million at NASA, $25 million at DHS or $10 million at any other agency needs a written justification approved by the head of the agency, unless a 16.104(e) exception applies: emergency or contingency response, research and development, or pre-production development for a major system.",
+  "Multiple-award base contracts are exempt, but task orders, delivery orders and BPAs under them are not. The FAR Council's June 25, 2026 guidance applies the justification to solicitations issued on or after July 15, 2026 (approval needed before the solicitation is released), to earlier solicitations not yet awarded, and to existing contracts and orders with at least 18 months left, including options, on that date.",
+  "Section numbers moved. 16.104, 16.305 and 16.505 now point at different rules, and the ordering rules are split across 16.506 to 16.508. The DoD, NASA and Coast Guard order protest threshold in the rewrite reads $35 million, matching the statute Congress amended in December 2024; the codified FAR still says $25 million.",
+  "Until a final rule takes effect, the rewrite applies through each agency's class deviation and the dates in it; the clauses in your contract govern what you have agreed to. The status line above shows where the formal rulemaking stands."
  ],
  "codified": {
@@ -25,6 +25,6 @@
   {
    "date": "2026-07-01",
-   "what": "Model text updated to implement E.O. 14402: new 16.104 justification for covered contracts and orders, fixed-price stated as the default and preferred type at 16.102(b), justification cross-references added to the FFP level-of-effort, cost-reimbursement, incentive, award-fee, T&M and letter contract sections, and \"or a designee\" removed from 16.603-3. The FAR Council's June 25, 2026 memo asked agencies to update their Part 16 and 52 deviations by July 15, 2026.",
-   "sourceUrl": "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
+   "what": "Model text updated to implement E.O. 14402 (deviation guide update date): new 16.104 justification for covered contracts and orders, fixed-price stated as the default and preferred type at 16.102(b), justification cross-references added to the FFP level-of-effort, cost-reimbursement, incentive, award-fee, T&M and letter contract sections, and \"or a designee\" removed from 16.603-3. The FAR Council's June 25, 2026 memo, which carries the changed text, asked agencies to update their Part 16 and 52 deviations by July 15, 2026.",
+   "sourceUrl": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide"
   }
  ],
@@ -34,5 +34,5 @@
   "effective": "2026-03-16",
   "revisionDate": "2026-07-15",
-  "revisionSummary": "Revision 1, signed 2026-07-15 and effective immediately, supersedes the February 20, 2026 deviation for FAR Part 16 and DFARS Part 216. It adds E.O. 14402 to what the deviation implements, with DoD submission steps for justifications at PGI 216.104-70 (an existing covered contract with at least 18 months left as of July 15, 2026 needs an approved justification by July 15, 2027). It uses the DFARS 206.104 approval authorities for exceptions to fair opportunity in place of the FAR's, and its DFARS 216.507-5(c) provides postaward debriefings for orders of $15 million or more.",
+  "revisionSummary": "Revision 1, signed 2026-07-15, \"revises and supersedes\" the deviation issued February 20, 2026 and is effective immediately, covering FAR Part 16 and DFARS Part 216. It adds E.O. 14402 to what the deviation implements, with DoD steps at PGI 216.104-70: solicitations issued on or after July 15, 2026 need an approved justification before issuance, and an existing covered contract with at least 18 months left as of that date needs one by July 15, 2027. It uses the DFARS 206.104 approval authorities for exceptions to fair opportunity in place of the FAR's, and DFARS 216.507-5(c) requires postaward debriefings for orders valued at $15 million or more.",
   "sourceUrl": "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
  },
@@ -40,10 +40,10 @@
   {
    "id": "eo-14402-justification-thresholds",
-   "topic": "A head-of-agency justification for non-fixed-price contracts at set dollar thresholds",
+   "topic": "A head-of-agency justification for covered contracts and orders at set dollar thresholds",
    "subpart": "16.1",
    "before": "No such requirement. Current 16.104 is \"Factors in selecting contract types\", a list of twelve factors from price competition to acquisition history. A cost-reimbursement contract needs a written acquisition plan approved and signed at least one level above the contracting officer (16.301-2(b), 16.301-3(a)).",
-   "after": "New 16.104, \"Executive Order 14402 justification for covered contracts and orders.\" A covered contract or order is one that is other than fixed-price, firm-fixed-price level-of-effort term, or a hybrid with either element (16.104(a)). \"The head of the agency must approve a written justification\" before using one valued at or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for all other agencies (16.104(b), (c)(1)). Approval may be delegated only to the chief acquisition officer or another non-career SES official (16.104(d)(2)), and lasts for the life of the contract or order (16.104(c)(5)). Exceptions: emergency, major disaster or contingency response; research and development; pre-production development for a major system (16.104(e)).",
+   "after": "New 16.104, \"Executive Order 14402 justification for covered contracts and orders.\" A covered contract or order is one that is other than fixed-price, firm-fixed-price level-of-effort term, or a hybrid with either element (16.104(a)). \"The head of the agency must approve a written justification\" before using one valued at or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for all other agencies (16.104(b), (c)(1)); a hybrid counts when its covered portion meets the threshold (16.104(c)(2)). Approval may be delegated only to the chief acquisition officer or another non-career SES official (16.104(d)(2)), and lasts for the life of the contract or order (16.104(c)(5)). Exceptions: emergency, major disaster or contingency response; research and development; pre-production development for a major system (16.104(e)).",
    "changeType": "new",
-   "whatItMeans": "Above the threshold, a cost-type, T&M, labor-hour or FFP level-of-effort award needs sign-off at the top of the agency, not just one level above the contracting officer. Expect longer lead times for these types and more pressure to restructure work as fixed-price. The FAR Council's June 25, 2026 guidance applies the requirement to solicitations issued on or after July 15, 2026, and reaches existing contracts and orders with at least 18 months left, including options, as of that date, with those justifications due by July 15, 2027. At most civilian agencies the line is $10 million, low enough to reach many mid-size services awards.",
+   "whatItMeans": "Above the threshold, a covered award needs sign-off at the top of the agency, not just one level above the contracting officer. Expect longer lead times and more pressure to restructure work as fixed-price. The FAR Council's June 25, 2026 guidance sets the timing. For solicitations issued on or after July 15, 2026, the justification must be approved before the solicitation is released. For solicitations issued earlier but awarded on or after July 15, 2026, and for existing contracts and orders with at least 18 months left, including options, on that date, it should be issued by July 15, 2027. The executive order says \"exceeds\"; the at-or-above wording comes from the implementing text. At most civilian agencies the line is $10 million, low enough to reach many mid-size services awards.",
    "whoItHits": "Services contractors on cost-type, T&M, labor-hour or level-of-effort work; capture and pricing leads",
    "confidence": "high",
@@ -60,7 +60,7 @@
    "subpart": "16.1",
    "before": "No default type is named. 16.103(b): firm-fixed-price \"shall be used when the risk involved is minimal or can be predicted with an acceptable degree of certainty.\" 16.104(a): under effective price competition, \"a fixed-price contract is ordinarily in the Government's interest.\"",
-   "after": "16.102(b): \"Fixed-price contract types are the default and preferred contract types.\" If fixed-price does not fit the whole contract, the contracting officer considers whether a portion can be fixed-price. Firm-fixed-price must be used when risk is minimal or predictable (16.102(c)), and contracting officers should avoid extended use of cost-reimbursement or T&M contracts (16.102(d)).",
+   "after": "16.102(b): \"Fixed-price contract types are the default and preferred contract types.\" If fixed-price does not fit the whole contract, the contracting officer considers whether a portion can be fixed-price. Firm-fixed-price must be used when risk is minimal or predictable (16.102(c)), and contracting officers should avoid extended use of a cost-reimbursement or T&M contract after experience provides a basis for firmer pricing (16.102(d)).",
    "changeType": "new",
-   "whatItMeans": "A default is not a ban. Other types stay available, but the burden shifts: anything other than fixed-price has to be explained, and above the 16.104 thresholds approved at the top. If your approach depends on cost-type or T&M, be ready to show why fixed-price will not work, and consider offering a fixed-price portion. The default covers all fixed-price types, including fixed-price incentive and economic price adjustment, not only firm-fixed-price.",
+   "whatItMeans": "A default is not a ban. Other types stay available, but the burden shifts: anything other than fixed-price has to be explained, and above the 16.104 thresholds approved at the top unless an exception applies. If your approach depends on cost-type or T&M, be ready to show why fixed-price will not work, and consider offering a fixed-price portion. The default covers all fixed-price types, including fixed-price incentive and economic price adjustment, not only firm-fixed-price.",
    "whoItHits": "Capture managers, pricing leads, proposal managers",
    "confidence": "high",
@@ -68,5 +68,5 @@
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
     "https://www.acquisition.gov/far/part-16",
-    "https://www.federalregister.gov/documents/2026/05/05/2026-08900/promoting-efficiency-accountability-and-performance-in-federal-contracting"
+    "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
    ]
   },
@@ -75,13 +75,13 @@
    "topic": "Orders and BPAs under multiple-award contracts are covered even though the base contract is not",
    "subpart": "16.1",
-   "before": "Current Part 16 has no contract-type approval at the order level. Orders follow the ordering rules in 16.505.",
-   "after": "16.104(e)(1): the justification requirement does not apply to multiple-award contracts. \"However, the justification requirement does apply to task orders, delivery orders, and BPAs under those contracts.\" A single-award indefinite-delivery contract is covered if the estimated total value of known and forecasted covered orders meets the threshold, or its ceiling if it allows only covered orders (16.104(c)(3)). For BPAs the head of the agency decides whether the requirement applies at BPA award or at each order (16.104(c)(4)). A hybrid is measured on its non-fixed-price portion (16.104(c)(2)).",
+   "before": "Current Part 16 has no threshold-based agency-head justification for orders. Existing contract-type approvals still reach orders: for example, a T&M \"contract or order\" needs a D&F, and approval by the head of the contracting activity when base plus options exceed three years (16.601(d)). Orders follow the ordering rules in 16.505.",
+   "after": "16.104(e)(1): the justification requirement does not apply to multiple-award contracts. \"However, the justification requirement does apply to task orders, delivery orders, and BPAs under those contracts.\" A single-award indefinite-delivery contract is covered if the estimated total value of known and forecasted covered orders meets the threshold, or its ceiling if it allows only covered orders (16.104(c)(3)). For BPAs the head of the agency decides whether the requirement applies at BPA award or at each order (16.104(c)(4)). A hybrid is measured on its covered portion (16.104(c)(2)).",
    "changeType": "new",
-   "whatItMeans": "Holding a T&M or cost-type lane on a multiple-award vehicle does not settle the question. Each covered order at or above the agency's threshold needs its own approved justification. Expect more orders competed as fixed-price, or as fixed-price line items alongside a smaller T&M portion. The FAR Council guidance says assisted acquisitions use the requesting (funding) agency's threshold.",
+   "whatItMeans": "Holding a T&M or cost-type lane on a multiple-award vehicle does not settle the question. Each covered order at or above the agency's threshold needs its own approved justification, on top of the D&Fs and approvals that already applied. Expect more orders competed as fixed-price, or as fixed-price line items alongside a smaller T&M portion. The FAR Council guidance says assisted acquisitions use the requesting (funding) agency's threshold.",
    "whoItHits": "IDIQ, GWAC and BPA holders with T&M, labor-hour or cost-type ordering lanes",
    "confidence": "high",
    "sourceUrls": [
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
-    "https://www.acquisition.gov/far/part-16",
+    "https://www.acquisition.gov/far/16.601",
     "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
    ]
@@ -106,12 +106,12 @@
    "topic": "T&M and labor-hour: same limits, plus the new justification",
    "subpart": "16.6",
-   "before": "16.601(d): a T&M contract may be used only if the contracting officer executes a D&F that no other contract type is suitable, signed before the base period and each option, approved by the head of the contracting activity when base plus options exceed three years, and the contract or order includes a ceiling price the contractor exceeds at its own risk. 16.602 applies the same conditions to labor-hour.",
+   "before": "16.601(d): a T&M contract or order may be used only if the contracting officer prepares a D&F that no other contract type is suitable, signed before the base period and any option periods, approved by the head of the contracting activity when base plus options exceed three years, and the contract or order includes a ceiling price the contractor exceeds at its own risk. 16.602 applies the same conditions to labor-hour.",
    "after": "The same conditions, split into 16.601-1 to 16.601-5. 16.601-3 adds \"(b) The agency head approves a justification if required by 16.104.\" 16.602 still applies 16.601-2 and 16.601-3 to labor-hour. 16.201 states: \"Time-and-materials contracts and labor-hour contracts are not fixed-price contracts.\"",
    "changeType": "expanded",
-   "whatItMeans": "The three-year approval by the head of the contracting activity and the ceiling price are unchanged, so day-to-day T&M administration looks the same. What changes is the gate above the threshold. The 16.201 sentence closes off any argument that T&M with fixed hourly rates counts as fixed-price for the executive order. At DoD, the revised DFARS 216.601-370 keeps its own D&F approval levels, including the senior contracting official for a T&M or labor-hour D&F above $1 million.",
+   "whatItMeans": "The three-year approval by the head of the contracting activity and the ceiling price are unchanged, so day-to-day T&M administration looks the same. What changes is the gate above the threshold. The 16.201 sentence closes off any argument that T&M with fixed hourly rates counts as fixed-price for the executive order. At DoD, the revised DFARS 216.601-370 keeps its own D&F approval levels, including the senior contracting official when the T&M or labor-hour portion exceeds $1 million.",
    "whoItHits": "Services firms on T&M and labor-hour contracts and orders",
    "confidence": "high",
    "sourceUrls": [
-    "https://www.acquisition.gov/far/part-16",
+    "https://www.acquisition.gov/far/16.601",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
     "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
@@ -123,7 +123,7 @@
    "subpart": "16.4",
    "before": "16.401(d): a D&F signed by the head of the contracting activity is completed for all incentive- and award-fee contracts. Award-fee rules sit in 16.401(e); fixed-price award fee at 16.404; cost-plus-incentive-fee at 16.405-1; cost-plus-award-fee at 16.405-2.",
-   "after": "The D&F signed by the head of the contracting activity stays (16.401-2(a)). New 16.401-2(b): cost-reimbursement incentive contracts need the 16.104 justification if required; \"Fixed-price incentive contracts based solely on factors other than cost, do not require a justification.\" Award fee moves into a new 16.402 (16.402-1 application, 16.402-2 limitations, 16.402-3 fixed-price award fee, 16.402-4 cost-plus-award-fee). 16.402-2(a) requires the 16.104 justification for award-fee contracts except fixed-price award-fee contracts based solely on factors other than cost.",
+   "after": "The D&F signed by the head of the contracting activity stays (16.401-2(a)). New 16.401-2(b): cost-reimbursement incentive contracts need the 16.104 justification if required; \"Fixed-price incentive contracts based solely on factors other than cost, do not require a justification.\" 16.404(a): \"A fixed-price incentive contract is a fixed-price contract that uses an established formula.\" Award fee moves into a new 16.402 (16.402-1 application, 16.402-2 limitations, 16.402-3 fixed-price award fee, 16.402-4 cost-plus-award-fee). 16.402-2(a) requires the 16.104 justification for award-fee contracts except fixed-price award-fee contracts based solely on factors other than cost.",
    "changeType": "expanded",
-   "whatItMeans": "A fixed-price contract with a performance or delivery incentive and no cost incentive stays outside the new approval. A fixed-price incentive with a cost share line does not get that express carve-out, and the text does not say whether it counts as other than fixed-price under 16.104, so ask the contracting officer. Cost-plus-incentive-fee and cost-plus-award-fee work above the threshold needs the head-of-agency justification on top of the D&F.",
+   "whatItMeans": "The rewrite calls a fixed-price incentive contract a fixed-price contract, and expressly exempts one based solely on factors other than cost. It does not say why that narrower exemption was needed for a type it already calls fixed-price, so if you hold or are pricing a fixed-price incentive with a cost share line, ask the contracting officer how the agency reads it. Cost-plus-incentive-fee and cost-plus-award-fee work above the threshold needs the head-of-agency justification on top of the D&F.",
    "whoItHits": "Contractors on incentive-fee and award-fee contracts, mostly R&D-adjacent and large programs",
    "confidence": "high",
@@ -141,5 +141,5 @@
    "after": "Renumbered to 16.206. 16.206-3 keeps the three use conditions at (a) to (c) and replaces the dollar limit with \"(d) The agency head approves a justification if required by 16.104.\" 16.104(a)(2) names firm-fixed-price, level-of-effort term as a covered type.",
    "changeType": "removed",
-   "whatItMeans": "Below the 16.104 thresholds, a level-of-effort FFP above the simplified acquisition threshold no longer needs the chief of the contracting office to approve it under Part 16. At or above the thresholds it needs the head of the agency. It is fixed-price in name but treated as non-fixed-price for the executive order, so an FFP level-of-effort structure does not avoid the justification.",
+   "whatItMeans": "Below the 16.104 thresholds, a level-of-effort FFP above the simplified acquisition threshold no longer needs the chief of the contracting office to approve it under Part 16. At or above the thresholds it needs the head of the agency, unless a 16.104(e) exception applies; research and development contracts or orders are one of them, so much research-support work may fall outside the justification. It is fixed-price in name but treated as covered for the executive order, so an FFP level-of-effort structure on its own does not avoid the justification.",
    "whoItHits": "Firms doing study, analysis and research support priced as level of effort",
    "confidence": "high",
@@ -152,10 +152,10 @@
   {
    "id": "dod-order-protest-threshold-35m",
-   "topic": "Order protest threshold for DoD, NASA and the Coast Guard reads $35 million, not $25 million",
+   "topic": "Order protest threshold for DoD, NASA and the Coast Guard: the FAR text catches up with the statute's $35 million",
    "subpart": "16.5",
-   "before": "16.505(a)(10)(i): no protest of an order except on scope, period or maximum value grounds, or an order valued in excess of $10 million for agencies other than DoD, NASA and the Coast Guard (41 U.S.C. 4106(f)), or in excess of $25 million for DoD, NASA or the Coast Guard (10 U.S.C. 3406(f)). Those protests go only to GAO (16.505(a)(10)(ii)).",
-   "after": "16.508(a): the same structure, with \"a protest of an order valued in excess of $35 million (10 U.S.C. 3406(f))\" for DoD, NASA or the Coast Guard and $10 million for other agencies. Protests above those values may only be filed with GAO (16.508(b)).",
-   "changeType": "narrowed",
-   "whatItMeans": "At DoD, NASA and the Coast Guard, an order between $25 million and $35 million cannot be protested at GAO on its merits under the rewrite's text. Both versions cite the same statute for the figure, and GAO's jurisdiction comes from the statute rather than the FAR, so check the current statute before relying on either number. DoD's revised clause 252.216-7010 also uses $35 million.",
+   "before": "16.505(a)(10)(i): no protest of an order except on the ground that it increases the scope, period or maximum value of the contract, or for an order valued in excess of $10 million for agencies other than DoD, NASA and the Coast Guard (41 U.S.C. 4106(f)), or in excess of $25 million for DoD, NASA or the Coast Guard (10 U.S.C. 3406(f)). Protests of orders above those thresholds may only be filed with GAO (16.505(a)(10)(ii)).",
+   "after": "16.508(a): the same structure. The scope, period or maximum value ground stays (16.508(a)(1)); the value thresholds read $10 million for other agencies and \"in excess of $35 million (10 U.S.C. 3406(f))\" for DoD, NASA or the Coast Guard (16.508(a)(2)). Protests above those thresholds may only be filed with GAO (16.508(b)). The statute already says $35 million: Pub. L. 118-159, sec. 885(f), approved December 23, 2024, substituted $35,000,000 for $25,000,000 in 10 U.S.C. 3406(f)(1)(B).",
+   "changeType": "unchanged-but-reworded",
+   "whatItMeans": "This is not a new restriction from the overhaul. Congress raised the DoD, NASA and Coast Guard threshold to $35 million in December 2024, and the codified FAR still shows the old $25 million. Under the statute, an order at those agencies valued at $35 million or less cannot be protested on its merits; only a scope, period or maximum value protest is open at any value. The statute gives GAO exclusive jurisdiction over the value-based protests. If a protest decision turns on the number, read the statute rather than either FAR text.",
    "whoItHits": "Unsuccessful offerors on DoD, NASA and Coast Guard task and delivery orders",
    "confidence": "high",
@@ -163,5 +163,5 @@
     "https://www.acquisition.gov/far/16.505",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
-    "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
+    "https://uscode.house.gov/us/usc/119-120/t10/s3406/"
    ]
   },
@@ -186,13 +186,12 @@
    "subpart": "16.5",
    "before": "No on-ramp, off-ramp or open season provision appears in current Part 16.",
-   "after": "16.504-4 On-ramps and off-ramps: solicitations and contracts may provide for adding contractors and increasing maximum quantities during open seasons, and for removing contractors for underperformance, for failure to participate in competitions, or at the awardee's request, to \"maintain a current, competitive, and innovative pool of vendors.\"",
+   "after": "16.504-4 On-ramps and off-ramps: contracts may add contractors and raise maximum quantities during open seasons, and remove contractors for underperformance, for failure to participate in competitions, or at the awardee's request, to \"maintain a current, competitive, and innovative pool of vendors.\" 16.504-5(h)(3): \"If the ordering period exceeds five years,\" provide for on-ramps unless the contracting officer documents that they are not in the Government's best interests. 16.505(e) already prescribes two alternates to 52.216-22 for off-ramp cancellation: Alternate I for a unilateral cancellation either party can use, Alternate II when the agency keeps discretion to disapprove contractor-requested off-ramps.",
    "changeType": "new",
-   "whatItMeans": "Missing the initial award on a vehicle with an on-ramp is no longer the end of the road. Off-ramps cut the other way: a holder that stops bidding on orders, or underperforms, can be removed. Read the vehicle's on-ramp and off-ramp terms before treating an award as a long-term asset. The proposed rule would add Alternates I and II to 52.216-22 to set off-ramp cancellation terms.",
+   "whatItMeans": "Missing the initial award on a vehicle with an on-ramp is no longer the end of the road, and on vehicles with an ordering period over five years on-ramps are the expected default. Off-ramps cut the other way: a holder that stops bidding on orders, or underperforms, can be removed. Read the vehicle's on-ramp and off-ramp terms, and which 52.216-22 alternate it uses, before treating an award as a long-term asset.",
    "whoItHits": "Small businesses chasing or holding IDIQ and GWAC seats",
    "confidence": "high",
    "sourceUrls": [
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
-    "https://www.acquisition.gov/far/part-16",
-    "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and"
+    "https://www.acquisition.gov/far/part-16"
    ]
   },
@@ -215,15 +214,17 @@
   {
    "id": "letter-contract-designee-removed",
-   "topic": "Letter contracts: the head of the contracting activity decides, with no designee",
+   "topic": "Letter contracts: \"or a designee\" struck, and a justification added above the threshold",
    "subpart": "16.6",
    "before": "16.603-3: a letter contract may be used only after \"the head of the contracting activity or a designee\" determines in writing that no other contract is suitable.",
-   "after": "16.603-3: \"A letter contract may be used only after the head of the contracting activity determines in writing\" that no other contract is suitable. The words \"or a designee\" were struck in the June 2026 E.O. 14402 changes, which also added that the agency head must approve a justification if 16.104 requires one. Definitization within 180 days or before 40 percent of the work, and the 50 percent liability cap, carry over at 16.603-2.",
-   "changeType": "narrowed",
-   "whatItMeans": "Letter contracts get harder to issue: the written determination sits with the head of the contracting activity by name, and a covered letter contract above the threshold also needs head-of-agency approval. If you are asked to start work under a letter contract, expect more lead time. Part 16 does not say whether general agency delegation rules still let the head of the contracting activity hand this off.",
+   "after": "16.603-3: \"A letter contract may be used only after the head of the contracting activity determines in writing\" that no other contract is suitable. The words \"or a designee\" were struck in the June 2026 E.O. 14402 changes, which also added that the agency head must approve a justification if 16.104 requires one. Definitization within 180 days or before 40 percent of the work, whichever occurs first, with an extension allowed in extreme cases under agency procedures, carries over at 16.603-2, as does the 50 percent liability cap, which the official who authorized the letter contract can raise in advance.",
+   "changeType": "expanded",
+   "whatItMeans": "The added step is the head-of-agency justification for a covered letter contract above the threshold; plan for that lead time if you are asked to start work under one. Striking \"or a designee\" does not by itself bar delegation: the rewritten FAR's general convention at 1.107(b) is that \"Each authority is delegable unless specifically stated otherwise,\" so whether the head of the contracting activity can hand this off depends on agency rules.",
    "whoItHits": "Contractors supporting urgent starts and undefinitized work",
    "confidence": "high",
    "sourceUrls": [
     "https://www.acquisition.gov/far/16.603-3",
-    "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
+    "https://www.acquisition.gov/far/16.603-2",
+    "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
+    "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1",
     "https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf"
    ]
@@ -246,15 +247,15 @@
   },
   {
-   "id": "set-aside-dropped-from-fair-opportunity-exceptions",
-   "topic": "Small business set-asides of orders are no longer in the Part 16 exception list",
+   "id": "order-set-aside-authority-reorganized",
+   "topic": "Small business set-asides of orders move out of the exception list into their own paragraph",
    "subpart": "16.5",
    "before": "16.505(b)(2)(i): the exceptions to fair opportunity include orders set aside for small business under 15 U.S.C. 644(r).",
-   "after": "16.507-6(b) lists six exceptions: urgency; unique or highly specialized work; logical follow-on; minimum guarantee; a statute-specified source above the simplified acquisition threshold; and, for DoD, NASA and the Coast Guard, a Part 6 exception. The set-aside is not among them. The rewritten Part 19 covers set-asides of orders at 19.111-2, which says the decision is \"not a basis for protest\" and still points to 16.505(a)(10)(i) for protests otherwise authorized.",
-   "changeType": "removed",
-   "whatItMeans": "Order set-asides have not disappeared; they sit in Part 19 rather than the Part 16 exception list. Look to 19.111-2 and the vehicle's own terms for whether orders will be set aside. Note the stale cross-reference: 19.111-2 points to 16.505(a)(10)(i), which in the rewritten Part 16 is no longer the protest section; that is now 16.508. Medium confidence because this read rests partly on what the rewritten list leaves out.",
+   "after": "16.507-6(b) lists six exceptions: urgency; unique or highly specialized work; logical follow-on; minimum guarantee; a statute-specified source above the simplified acquisition threshold; and, for DoD, NASA and the Coast Guard, a Part 6 exception. Set-asides are handled separately at 16.507-6(c), \"Small business considerations\": Part 19 and 15 U.S.C. 644(r) \"provide authority for setting aside orders\" and placing orders under reserves, which are not subject to the justification, approval and posting requirements in paragraphs (d) to (f). The rewritten Part 19 covers set-asides of orders at 19.111-2, which says the decision is \"not a basis for protest\" and still points to 16.505(a)(10)(i) for protests otherwise authorized.",
+   "changeType": "renumbered",
+   "whatItMeans": "Order set-asides and reserves keep their footing and still need no exception justification; the authority now sits in its own paragraph, 16.507-6(c), with the detail in Part 19 at 19.111-2. Note the stale cross-reference: 19.111-2 points to 16.505(a)(10)(i), but in the rewritten Part 16, 16.505 is the solicitation provisions and contract clauses section; protests of orders are now at 16.508.",
    "whoItHits": "Small businesses on multiple-award vehicles",
-   "confidence": "medium",
-   "sourceUrls": [
-    "https://www.acquisition.gov/far/part-16",
+   "confidence": "high",
+   "sourceUrls": [
+    "https://www.acquisition.gov/far/16.505",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19"
@@ -320,9 +321,9 @@
   {
    "topic": "Approval levels for exceptions to fair opportunity",
-   "detail": "Same dollar ladder: the contracting officer's certification up to $900,000, the advocate for competition up to $20 million, the head of the contracting activity or a designee up to $90 million ($150 million for DoD, NASA and the Coast Guard), and the senior procurement executive above that. DoD's Revision 1 deviation substitutes the DFARS 206.104 approval authorities.",
-   "currentCite": "16.505(b)(2)",
-   "rfoCite": "16.507-6",
-   "sourceUrls": [
-    "https://www.acquisition.gov/far/part-16",
+   "detail": "Same dollar ladder: the contracting officer's certification up to $900,000; the advocate for competition up to $20 million; up to $90 million ($150 million for DoD, NASA and the Coast Guard), the head of the procuring activity placing the order, a designee who is a general or flag officer or a civilian above GS-15, or the higher official; and the senior procurement executive above that. DoD's Revision 1 deviation substitutes the DFARS 206.104 approval authorities.",
+   "currentCite": "16.505(b)(2)(ii)(C)",
+   "rfoCite": "16.507-6(e)",
+   "sourceUrls": [
+    "https://www.acquisition.gov/far/16.505",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
     "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf"
@@ -331,9 +332,9 @@
   {
    "topic": "Letter contract definitization and liability limits",
-   "detail": "Definitization is still due within 180 days of the letter contract or before 40 percent of the work is complete, and the Government's maximum liability still may not exceed 50 percent of the estimated cost of the definitive contract unless the approving official allows more.",
+   "detail": "Definitization is still due within 180 days of the letter contract or before 40 percent of the work is complete, whichever occurs first, and the contracting officer may allow more time in extreme cases under agency procedures. The Government's maximum liability still may not exceed 50 percent of the estimated cost of the definitive contract without advance approval from the official who authorized the letter contract.",
    "currentCite": "16.603-2",
    "rfoCite": "16.603-2",
    "sourceUrls": [
-    "https://www.acquisition.gov/far/part-16",
+    "https://www.acquisition.gov/far/16.603-2",
     "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
    ]
@@ -352,5 +353,5 @@
  "actions": [
   {
-   "action": "List every cost-type, T&M, labor-hour and FFP level-of-effort contract or order you hold with 18 months or more left, including options, as of July 15, 2026, and ask each contracting officer whether a 16.104 justification is in work. The FAR Council guidance says those justifications should be issued by July 15, 2027.",
+   "action": "List every cost-type, T&M, labor-hour and FFP level-of-effort contract or order you hold with 18 months or more left, including options, as of July 15, 2026, plus any bid on a solicitation issued before that date and not yet awarded, and ask each contracting officer whether a 16.104 justification is in work. The FAR Council guidance says those justifications should be issued by July 15, 2027.",
    "changeId": "eo-14402-justification-thresholds"
   },
@@ -372,5 +373,5 @@
   },
   {
-   "action": "Read each multiple-award vehicle's on-ramp and off-ramp terms, and track your order participation if inactive holders can be removed.",
+   "action": "Read each multiple-award vehicle's on-ramp and off-ramp terms and its 52.216-22 alternate, and track your order participation if inactive holders can be removed.",
    "changeId": "on-ramps-off-ramps-new"
   },
@@ -392,13 +393,13 @@
   {
    "q": "Is fixed-price now the required default, and from when?",
-   "a": "It is the default, not a requirement. The rewritten 16.102(b) says fixed-price contract types \"are the default and preferred contract types\"; other types remain available with documentation and, at or above the 16.104 thresholds, an approved justification. The source is E.O. 14402, signed April 30, 2026. The model text was updated July 1, 2026, the FAR Council asked agencies to update their Part 16 and 52 deviations by July 15, 2026, and its guidance applies the justification to solicitations issued on or after July 15, 2026. The codified FAR (FAC 2026-01) has no default statement, so the rule reaches your contract only through your agency's class deviation and the clauses in your contract."
+   "a": "It is the default, not a requirement. The model text's 16.102(b) says fixed-price contract types \"are the default and preferred contract types\"; other types remain available with documentation and, at or above the 16.104 thresholds, an approved justification unless an exception applies. The source is E.O. 14402, signed April 30, 2026. The model text was updated July 1, 2026, and the FAR Council asked agencies to update their Part 16 and 52 deviations by July 15, 2026. Its guidance applies the justification to solicitations issued on or after July 15, 2026, which need approval before release, to earlier solicitations not yet awarded, and to existing contracts and orders with at least 18 months left. The codified FAR (FAC 2026-01) has no default statement, so the rule applies through your agency's class deviation and its dates; the clauses in your contract govern what you have agreed to, but a missing clause does not waive an approval the agency must get."
   },
   {
    "q": "What approval is needed for a cost-type contract, and at what dollar thresholds?",
-   "a": "At any value: a written acquisition plan approved at least one level above the contracting officer, an adequate accounting system, and enough Government resources to manage it; cost-type is never allowed for commercial products or services (16.301-3). At or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for any other agency, the head of the agency must also approve a written justification before use, delegable only to the chief acquisition officer or another non-career SES official (16.104). The same thresholds apply to T&M, labor-hour and FFP level-of-effort. Incentive- and award-fee contracts still need a D&F signed by the head of the contracting activity, and T&M still needs that official's approval when base plus options exceed three years."
+   "a": "At any value: a written acquisition plan approved at least one level above the contracting officer, an adequate accounting system, and enough Government resources to manage it; cost-type is never allowed for commercial products or services (16.301-3). At or above $100 million for DoD, $35 million for NASA, $25 million for DHS or $10 million for any other agency, the head of the agency must also approve a written justification before use, delegable only to the chief acquisition officer or another non-career SES official (16.104). The same thresholds apply to T&M, labor-hour and FFP level-of-effort, and to the covered portion of a hybrid. Emergency, major disaster or contingency response, research and development, and pre-production development for a major system are exempt (16.104(e)). Incentive- and award-fee contracts still need a D&F signed by the head of the contracting activity, and T&M still needs that official's approval when base plus options exceed three years."
   },
   {
    "q": "What changed between the old and new Part 16?",
-   "a": "Four things matter most. Fixed-price is stated as the default, and other-than-fixed-price contracts and orders above set thresholds need a head-of-agency justification, including orders under multiple-award contracts. Section numbers moved, so 16.104, 16.305 and 16.505 now point at different rules and the ordering rules sit at 16.506 to 16.508. On-ramps and off-ramps are written in for multiple-award contracts. And some limits loosened or shifted: the simplified acquisition threshold cap on FFP level-of-effort is gone, unlisted contract types are allowed, and the DoD, NASA and Coast Guard order protest threshold reads $35 million. This comparison uses the model deviation text as posted on acquisition.gov on 2026-12-11, which includes the July 1, 2026 update."
+   "a": "Four things matter most. Fixed-price is stated as the default, and covered contracts and orders above set thresholds need a head-of-agency justification unless an exception applies, including orders under multiple-award contracts. Section numbers moved, so 16.104, 16.305 and 16.505 now point at different rules and the ordering rules sit at 16.506 to 16.508. On-ramps and off-ramps are written in for multiple-award contracts. And some limits loosened: the simplified acquisition threshold cap on FFP level-of-effort is gone and unlisted contract types are allowed. The DoD, NASA and Coast Guard order protest threshold now reads $35 million, matching a 2024 change to the statute. This comparison uses the model deviation text as posted on acquisition.gov on 2026-12-11, which includes the July 1, 2026 update."
   },
   {
@@ -408,5 +409,5 @@
   {
    "q": "Did anything change for protests of task and delivery orders?",
-   "a": "The protest rules moved from 16.505(a)(10) to 16.508. The civilian threshold stays at $10 million, but the figure for DoD, NASA and the Coast Guard reads $35 million in the rewrite against $25 million in the current FAR. Protests above the thresholds still go only to GAO. The rewritten Part 19 adds that a decision to set aside an order, or not, is not a basis for protest."
+   "a": "The protest rules moved from 16.505(a)(10) to 16.508. A protest that an order increases the contract's scope, period or maximum value is still allowed at any value. For value-based protests the civilian threshold stays at $10 million, and the figure for DoD, NASA and the Coast Guard reads $35 million in the rewrite against $25 million in the codified FAR. That is the FAR text catching up with the statute: Congress raised the threshold to $35 million in December 2024 (10 U.S.C. 3406(f)). Value-based protests still go only to GAO. The rewritten Part 19 adds that a decision to set aside an order, or not, is not a basis for protest."
   }
  ],
@@ -421,16 +422,32 @@
   },
   {
+   "name": "Current FAR 16.601, Time-and-materials contracts",
+   "url": "https://www.acquisition.gov/far/16.601"
+  },
+  {
    "name": "Current FAR 16.207-3, FFP level-of-effort limitations",
    "url": "https://www.acquisition.gov/far/16.207-3"
   },
   {
+   "name": "Current FAR 16.603-2, Letter contract application",
+   "url": "https://www.acquisition.gov/far/16.603-2"
+  },
+  {
    "name": "Current FAR 16.603-3, Letter contract limitations",
    "url": "https://www.acquisition.gov/far/16.603-3"
   },
   {
+   "name": "Current FAR 1.602-1, Contracting officer authority (clearances and approvals before award)",
+   "url": "https://www.acquisition.gov/far/1.602-1"
+  },
+  {
    "name": "FAR overhaul model deviation text, Part 16",
    "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16"
   },
   {
+   "name": "FAR overhaul model deviation text, Part 1 (1.107(b) delegation convention)",
+   "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1"
+  },
+  {
    "name": "FAR part deviation guide index (Part 16 issuance and update dates, agency deviations)",
    "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide"
@@ -449,4 +466,8 @@
   },
   {
+   "name": "10 U.S.C. 3406, Task and delivery order contracts: orders (protest threshold at (f); amended by Pub. L. 118-159, sec. 885(f), December 23, 2024)",
+   "url": "https://uscode.house.gov/us/usc/119-120/t10/s3406/"
+  },
+  {
    "name": "Proposed rule, FAR Parts 16, 17 and 35, FAR Case 2026-006 (2026-19160, published 2026-09-18, comments closed 2026-10-19)",
    "url": "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and"
</stdin>
codex
I’ll check only the fix diff against the web sources, including another attempt to open the DoD Revision 1 PDF.
web search: 
web search: site:acquisition.gov "FAR-Council-Guidance-to-Implement-EO-14402" ...
web search: 
web search: "2026-O0045" "Revision 1" ...
web search: 
web search: 'Each authority'
web search: 
web search: https://acqweb.staging.acqebiz.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf
codex
The fixes appear to resolve the numbered findings. The revised headline still omits the exception qualification requested in round 1. The DoD Revision 1 PDF is still inaccessible; I’m making one final retrieval attempt before reporting those claims as unverified.
web search: 
web search: site:acq.osd.mil "2026-O0045" "July 15, 2026" ...
web search: 
web search: '50 percent'
codex
1. **Resolved** — Pending awards added; mandatory pre-solicitation approval distinguished from the transitional “should” deadline. [Council guidance, p. 3](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf).
2. **Resolved** — Existing order-level D&Fs and three-year HCA approval acknowledged. [16.601(d)](https://www.acquisition.gov/far/16.601).
3. **Resolved** — “Procuring activity” and qualified designee/higher-official alternatives corrected. [16.505(b)(2)(ii)(C)](https://www.acquisition.gov/far/16.505).
4. **Resolved** — Personal-approval conclusion removed; general delegability rule added. [Model 1.107(b)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1).
5. **Resolved** — Correctly describes statutory alignment and limits GAO exclusivity to value-based protests. [10 U.S.C. 3406(f)](https://uscode.house.gov/us/usc/119-120/t10/s3406/), [§885(f)](https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm).
6. **Resolved** — Approval applicability separated from incorporated contractual obligations. [1.602-1(b)](https://www.acquisition.gov/far/1.602-1).
7. **Resolved** — Separate set-aside/reserve authority recognized; stale Part 19 cross-reference retained accurately. [Model 16.507-6(c)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16), [19.111-2](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19).
8. **Resolved** — Fixed-price incentive classification stated; remaining caution describes the narrower exemption rather than textual silence. [Model 16.404(a)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
9. **Resolved at the identified locations** — Exceptions and covered hybrid portions added to the summaries, FAQ and LOE explanation. [Model 16.104(c), (e)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
10. **Resolved** — Over-five-year qualification and existing model prescriptions for cancellation alternates added. [Model 16.504-5(h)(3), 16.505(e)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
11. **Resolved** — Earlier deadline, extreme-case extension and advance liability-cap approval included. [16.603-2(c)–(d)](https://www.acquisition.gov/far/16.603-2).

**Changed-line findings:** No new factual error independently verified. One additional round-1 correction remains incomplete:

- **P1 — Headline still omits exceptions:** “covered contract types above set dollar lines need the agency head’s sign-off.” Being *covered* does not eliminate the exceptions. Source: “Unless an exception in paragraph (e) of this section applies.” Add **“unless an exception applies.”** [Model 16.104(c)(1)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).

The posting-date source attachment is **resolved**: the index expressly says “UPDATE: July 1, 2026.” [Deviation index](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide).

**DoD Revision 1:** I still could not open the [cited PDF](https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf). Consequently, I cannot independently confirm or refute any of its listed claims: supersession wording, immediate effectiveness, July 15 signature, substituted approval authorities, PGI approval timing, $15 million debriefings, or the $1 million senior-contracting-official threshold. These remain verification gaps, not findings of falsity.
tokens used
92,225
1. **Resolved** — Pending awards added; mandatory pre-solicitation approval distinguished from the transitional “should” deadline. [Council guidance, p. 3](https://www.acquisition.gov/sites/default/files/page_file_uploads/FAR-Council-Guidance-to-Implement-EO-14402.pdf).
2. **Resolved** — Existing order-level D&Fs and three-year HCA approval acknowledged. [16.601(d)](https://www.acquisition.gov/far/16.601).
3. **Resolved** — “Procuring activity” and qualified designee/higher-official alternatives corrected. [16.505(b)(2)(ii)(C)](https://www.acquisition.gov/far/16.505).
4. **Resolved** — Personal-approval conclusion removed; general delegability rule added. [Model 1.107(b)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-1).
5. **Resolved** — Correctly describes statutory alignment and limits GAO exclusivity to value-based protests. [10 U.S.C. 3406(f)](https://uscode.house.gov/us/usc/119-120/t10/s3406/), [§885(f)](https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm).
6. **Resolved** — Approval applicability separated from incorporated contractual obligations. [1.602-1(b)](https://www.acquisition.gov/far/1.602-1).
7. **Resolved** — Separate set-aside/reserve authority recognized; stale Part 19 cross-reference retained accurately. [Model 16.507-6(c)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16), [19.111-2](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-19).
8. **Resolved** — Fixed-price incentive classification stated; remaining caution describes the narrower exemption rather than textual silence. [Model 16.404(a)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
9. **Resolved at the identified locations** — Exceptions and covered hybrid portions added to the summaries, FAQ and LOE explanation. [Model 16.104(c), (e)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
10. **Resolved** — Over-five-year qualification and existing model prescriptions for cancellation alternates added. [Model 16.504-5(h)(3), 16.505(e)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
11. **Resolved** — Earlier deadline, extreme-case extension and advance liability-cap approval included. [16.603-2(c)–(d)](https://www.acquisition.gov/far/16.603-2).

**Changed-line findings:** No new factual error independently verified. One additional round-1 correction remains incomplete:

- **P1 — Headline still omits exceptions:** “covered contract types above set dollar lines need the agency head’s sign-off.” Being *covered* does not eliminate the exceptions. Source: “Unless an exception in paragraph (e) of this section applies.” Add **“unless an exception applies.”** [Model 16.104(c)(1)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).

The posting-date source attachment is **resolved**: the index expressly says “UPDATE: July 1, 2026.” [Deviation index](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide).

**DoD Revision 1:** I still could not open the [cited PDF](https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-216/2026-O0045_Rev_1_TAB_A_Deviation_Memo_Part_216.pdf). Consequently, I cannot independently confirm or refute any of its listed claims: supersession wording, immediate effectiveness, July 15 signature, substituted approval authorities, PGI approval timing, $15 million debriefings, or the $1 million senior-contracting-official threshold. These remain verification gaps, not findings of falsity.
