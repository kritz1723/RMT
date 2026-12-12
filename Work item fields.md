# Trace work-item field reference

These starter fields support review by R&D, Quality, and Regulatory Affairs. Open **New work item**, select a type, and expand **Fields for this type** to enter the details available at intake. The remaining fields can be completed during investigation, implementation, or review.

Every record has an ID, type, title, status, assignee, linked work items, and a local activity history. Custom projects can also assign a milestone process step. Requirements start as Unclassified until the team chooses a level.

## Requirements

| Work item | Type-specific fields |
|---|---|
| Requirement | Acceptance criteria · Verification method · Rationale · Originating need or clause · Allocated subsystem · Priority |

## Sources

| Work item | Type-specific fields |
|---|---|
| Regulatory source | Source reference · Edition or revision · Clause · Market · Applicability rationale · Applicability reviewer |
| User research | Source reference · Study date · User population · Use environment · Observation · Interpretation |

## Design and implementation

| Work item | Type-specific fields |
|---|---|
| Design output | Specification reference · Design revision · Allocated component · Interface dependencies · Review notes |
| Module | Component owner · Design reference · Module version · Interfaces |
| Code revision | Repository · Commit reference · Build identifier · Component · Peer review reference · CI evidence |

## Risk management

| Work item | Type-specific fields |
|---|---|
| Risk control | Hazard · Sequence of events · Hazardous situation · Potential harm · Initial risk evaluation · Control measure · Control implementation evidence · Control effectiveness evidence · Residual risk evaluation · Risk acceptance rationale |

## Verification and validation

| Work item | Type-specific fields |
|---|---|
| Test case | Protocol revision · Verification method · Preconditions · Test environment · Test procedure · Expected result · Acceptance criteria |
| Test suite | Scope · Target build · Entry criteria · Exit criteria |
| Test run | Protocol revision executed · Build under test · Equipment and configuration · Execution date · Executed by · Actual result · Evidence reference · Deviation or defect reference |
| Validation | Intended users · Use scenario · Use environment · Device configuration · Protocol reference · Validation criteria · Observed outcome · Conclusion and evidence |

## Change and release

| Work item | Type-specific fields |
|---|---|
| Change request | Reason for change · Affected baseline · Proposed change · Impact on risk and regulatory submissions · Verification and validation plan · Implementation evidence · Decision and rationale |
| Release review | Release candidate · Configuration baseline · Scope and markets · Verification and validation summary · Open anomalies and rationale · Residual risk review · Release decision · Decision date |

## Quality events

| Work item | Type-specific fields |
|---|---|
| Defect | Reproduction status · Affected requirements · Detection phase · Affected version and environment · Steps to reproduce · Expected behavior · Observed behavior · Severity and safety impact · Priority · Investigation and cause · Fix revision · Retest evidence |
| Nonconformance (NC) | Detection date · Detection source · Unmet requirement or procedure · Objective evidence · Affected product or process · Lot, quantity and extent · Containment · Disposition and authorization · Correction evidence · CAPA decision and rationale |
| CAPA | Action category · Trigger and scope · Immediate correction · Root cause and supporting evidence · Action plan and owners · Target date · Implementation evidence · Effectiveness criteria · Effectiveness review date · Effectiveness result and evidence · Closure decision and reviewer |

## Post-market surveillance

| Work item | Type-specific fields |
|---|---|
| Complaint | Date received · Event date · Market · Reporter contact reference · Device model and UDI · Lot, serial or software version · Event narrative · Patient or user outcome · Investigation or rationale · Reportability assessment reference · Actions taken · Response and closure |
| Surveillance signal | Data sources · Device population · Observation period · Event count · Exposure denominator · Baseline and alert threshold · Trend evaluation · Risk impact · Escalation decision |
| Reportability assessment | Awareness date · Market and authority · Applicable reporting rule · Event classification · Decision and rationale · Decision reviewer · Reporting deadline · Submission date · Submission reference · Follow-up status |
| Field action | Reason and health risk · Affected devices and lots · Markets and distribution scope · Action strategy · Notification date · Communication reference · Recovery or reconciliation · Effectiveness check · Closure decision |

## Example from complaint to verified change

Log the original field report as a **Complaint**. Link a **Reportability assessment** when Regulatory Affairs evaluates the event. If engineering reproduces a failure, link a **Defect**. If the investigation establishes an unmet specification or procedure, document it in an **NC** with objective evidence and disposition. If Quality initiates a **CAPA**, record its scope, cause, action owners, and effectiveness criteria. Link the implemented **Change request** and **Test run** to the affected requirement. Record CAPA effectiveness against its own criteria before the closure decision.

The preview stores these records locally. Regulatory decisions, deadlines, and release approvals are entered by the responsible team under its procedures.

## Select regression tests after reproducing a defect

Open the defect, mark it Reproduced, select its affected requirement, and save. Link modules with Implements or Uses and link test cases with Verifies. Trace follows requirement breakdown and downstream implementation or usage links, including module-to-module dependencies. It highlights the reachable modules and suggests cases that verify a reachable record. Select the relevant cases and add them to a test suite. A suite can be created from New work item. Suite membership records planned coverage. Test runs record execution and results.
