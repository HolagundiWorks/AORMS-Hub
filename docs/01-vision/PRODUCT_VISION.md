# Product vision

Status: **Proposed** · Part of the [AORMS Suite master plan](../README.md)

## The problem

An architecture practice today runs on separate tools: CAD for drawings, spreadsheets for quantities and estimates, an office or accounting
package for fees and invoices, chat and email for the site, and folders for documents. The same project is typed in several times; a
revised drawing does not reach the estimate; the site's progress does not reach the bill. The practice's own software followed the same
pattern: AORMS (web office), MynaHub (desktop office), MynaHub Mobile, MynaCAD, MynaOps, plus separate AI and design-system efforts
([EXISTING_SYSTEM_AUDIT](../06-migration/EXISTING_SYSTEM_AUDIT.md)).

## The vision

**AORMS Suite supports an architectural project from registration to completion with one project record, three applications fit for
where the work happens, and the organisation in control of its own data.**

```mermaid
flowchart LR
    A[Enquiry & registration] --> B[Proposal & fee]
    B --> C[Design development]
    C --> D[Drawings & documentation]
    D --> E[Take-off & estimate]
    E --> F[Tender & contract]
    F --> G[Construction & site]
    G --> H[Billing & certification]
    H --> I[Completion & handover]
    classDef hub fill:#fff,stroke:#B83E16;
    classDef works fill:#fff,stroke:#102C80;
    classDef mobile fill:#fff,stroke:#166040;
    class A,B,F,H,I hub;
    class C,D,E works;
    class G mobile;
```

| Stage | Where it happens | What the suite keeps consistent |
|---|---|---|
| Registration, proposal, fee, contract, billing, completion | AORMS-Hub (web) | One client, one project, one fee schedule; invoices from approved progress |
| Design, drawings, documentation, take-off, estimate, BBS | AORMS-Works (Windows) | Drawing-linked quantities; estimate revisions tied to drawing revisions |
| Site progress, inspections, photos, approvals | AORMS-Mobile (Android) | Site records land on the same project the office bills from |

## What success looks like

1. A project is created once in AORMS-Hub and appears, with its levels and title block, in AORMS-Works and on the phone.
2. A drawing revision in AORMS-Works produces a new estimate version that the Hub shows, attributed and dated, without retyping.
3. A site inspection recorded on the phone is visible to the office and, where released, to the client portal.
4. The organisation can run the whole suite on infrastructure it controls, and leave with its data.
5. Every screen in the three apps is recognisably AORMS and accessible.

## What the suite is not

- Not a BIM authoring tool: 2D drafting conventions and spreadsheet-like estimation are kept; BIM is not forced on users.
- Not a general ERP: no warehouse, retail or manufacturing modules.
- Not an AI that decides: AI proposes; engines compute; people approve ([PRODUCT_PRINCIPLES](PRODUCT_PRINCIPLES.md)).
