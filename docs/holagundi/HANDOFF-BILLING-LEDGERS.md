# Handoff: bill matching, write-offs, and client ledgers

Architecture Office Suit (the desktop company file) now keeps a bill-wise bank match, a write-off, and a ledger for each client and project. AORMS does not. This note is the work to bring the portal up to the same books. It is not a request to copy the desktop screen.

The desktop company file is the source of the rules below. Outstanding on a tax invoice is:

`invoice total − cash received − TDS − credit notes − write-offs`

A write-off is not a receipt. A bank credit is not a write-off.

## What AORMS already has

Keep these. The desktop uses the same facts.

- Client kind: individual, company, or architect firm.
- GSTIN, PAN, state, and city on the client.
- Per-project onboarding: billing address, GSTIN, PAN, authorised representatives, and communication preference (email, WhatsApp, phone, portal).
- An esti cash-book match. That matches site cash. It does not match a client’s bill to a bank credit.

## What to build

### 1. Match a bank credit to bills

One credit can pay one bill, part of a bill, or several bills. One bill can be paid by several credits.

- The user chooses the bills and types the amount of this credit that applies to each.
- An amount smaller than the bill leaves the bill open. The next credit can pay the rest. That is an instalment.
- Amounts that add up to one credit can be split across two or more open bills.
- Any part of the credit that is not allocated stays unmatched, so a later bill can use it.
- The sum allocated cannot exceed the unmatched part of the credit, and cannot exceed what each bill still owes.
- TDS stays on the bill it was deducted from, with its section. One credit does not invent TDS for every bill.
- Ignoring a bank line (a charge, a transfer, interest) is separate. It needs a reason, and it is refused once the line has receipts.

Do not mark a bill paid just because a narration looks similar. The user confirms the allocation.

### 2. Write off a bill that will not be paid

When a bill, or the remainder of a bill, will not be collected:

- Record the date, the amount, and a reason.
- Post debit **Bad debts written off**, credit **Accounts receivable** for that client and project.
- Do not create a bank receipt and do not change the bank balance.
- The amount cannot exceed the outstanding balance.
- Only an issued tax invoice can be written off.
- Reversing a write-off requires a reason and posts the opposite journal. The original row stays.
- A bill with a receipt, a credit note, or a write-off cannot be cancelled until those are reversed. A credit note is still the right tool when the fee itself is reduced. A write-off is the right tool when the fee stands and the client will not pay.

### 3. A ledger for each client, and for each project

Accounts receivable stays the control account. Under it:

- Every client has a ledger: invoices debit the client; receipts (cash plus TDS), credit notes, and write-offs credit the client.
- When the client has more than one project, the same movements can be shown for one project. The client ledger is the total of that client’s projects.
- The report has an opening balance, a running balance, and a closing balance for the dates asked.
- A reversed receipt or a reversed write-off leaves the ledger. The journals remain, so the trial balance still agrees with the open invoices.

The control account plus these ledgers must agree: Accounts receivable equals the outstanding on issued tax invoices.

### 4. Client details the tax invoice needs

Add these to the client, in addition to the kind, GSTIN, PAN, state, and city AORMS already stores.

| Field | Use |
| --- | --- |
| Legal name | Printed on the tax invoice when it differs from the working name. |
| Billing address | Printed instead of the correspondence address when it is filled in. |
| City and state | Appended to the bill-to address when they are not already written there. State is the place of supply when the client is in another state and has no GSTIN. |
| TAN | Four letters, five digits, one letter. The deductor’s number on a TDS certificate. Empty is allowed. |
| GST registration | Regular, composition, unregistered, SEZ, or blank. |

The firm’s GST scheme still decides whether GST is charged. Do not change the 18 percent rate, or the intra-state CGST/SGST and inter-state IGST split, because of these fields. SEZ supplies are not given a special rate here; record the registration so a later change can be deliberate.

Print on the tax invoice: legal name (or the working name), billing address, GSTIN, PAN, and TAN when they are present.

## Out of scope for this handoff

- A live bank feed.
- Filing the GST return, or generating an e-invoice IRN.
- Rewriting journals that were already posted. New postings carry the client and the project. Older rows stay, and the ledger is built from the invoices, receipts, credit notes, and write-offs.
