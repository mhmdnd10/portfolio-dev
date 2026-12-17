---
title: "AI Invoice Automation"
slug: "ai-invoice-automation"
subtitle: "Automated supplier invoice processing for a German logistics company"
summary: "A system that reads, checks, numbers and files about 120 supplier invoices a month for Kob's GmbH, from the inbox to the right OneDrive folder, live since December 1, 2026."
role: "Solo Developer"
type: "Web dashboard + background worker + AI extraction"
status: "Live since December 1, 2026"
client: "Kob's GmbH, Germany"
stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Microsoft Graph", "Claude API", "Docker", "Caddy"]
tags: ["AI Engineering", "Automation", "Full-Stack"]
featured: true
order: 1
cover: "/images/case-studies/ai-invoice-automation/cover.png"
testimonial:
  quote: "He asked very precisely how we actually work before building anything, instead of building something that doesn't fit our day-to-day."
  author: "Dr. Batol Kobeissi"
  title: "Managing Director, Kob's GmbH"
---

I designed, built and deployed a system that reads, checks, numbers and files about 120 supplier invoices a month for Kob's GmbH, a German logistics company, live since December 1, 2026.

## At a glance

|  |  |
| --- | --- |
| **Client** | Kob's GmbH, Germany (parcel delivery subcontractor with its own vehicle fleet) |
| **My role** | Solo developer: requirements, system design, development, deployment, support |
| **Timeline** | About 6 weeks from first requirements to go-live, plus a one-month test phase |
| **Live since** | December 1, 2026 |
| **Volume** | About 120 supplier invoices a month |
| **Stack** | Next.js, TypeScript, PostgreSQL, Prisma, Microsoft Graph (Outlook + OneDrive), Claude API, Docker, Caddy, EU-hosted server |

## The challenge

Every incoming invoice was handled by hand, and every mistake ended up at the tax advisor.

- The managing director opened each PDF, renamed it, sorted it into a OneDrive folder and tracked what was still open: about **3 hours a month**.
- A bookkeeper numbered every paid invoice at month end (*Belegnummer*, e.g. `14-09.2026 (O2 445,87€).pdf`), before the month was uploaded to the tax advisor.
- Fleet invoices needed the fleet manager's approval, which happened by moving files between folders, with no overview of what was waiting.
- There was no systematic check for changed bank details, a common form of invoice fraud.

When I ran my first prototype on one real month (about 110 invoices), it found an invoice filed twice and possibly paid twice, one invoice filed three times, and eleven invoices in the wrong month.

## My approach

I started with the business, not the code: the first weeks were questions, not features.

1. **Understand the process.** I mapped who touches an invoice and why: payment methods (direct debit, transfer, card), approvals, payment reminders, credit notes, and how numbering works when an invoice is paid after the month was already submitted.
2. **Write it down.** 33 functional requirements, a database model and an API contract, agreed with the client before building.
3. **Test with real data early.** Before building the pipeline, I ran the AI extraction on one full month of real invoices and compared it with the human-made filenames.
4. **Small steps, each tested.** Business rules as pure functions with unit tests, database guarantees with integration tests, about 400 automated tests at go-live.
5. **A safe test month.** The live system read real emails but filed into a separate test folder, so the client could review everything before it touched her real folders.

## The solution

An invoice goes from the inbox to the right folder without anyone touching it; people only step in where a decision is needed.

1. **Intake.** A background worker checks the company mailbox every 10 minutes and takes every PDF attachment. Paper and portal invoices are uploaded in the dashboard.
2. **AI extraction.** The Claude API reads document type, supplier, invoice number, dates, total incl. VAT, IBAN, the payment method stated on the invoice, and the recipient.
3. **Rules.** Plain, tested code decides where the invoice goes: fleet invoices over 100 € wait for the fleet manager, transfers go to *to pay*, direct debits and card payments count as paid.
4. **Checks.** Warnings for a changed IBAN, duplicates, unusual amounts, documents not addressed to the company, and payment reminders linked to their original invoice.
5. **Filing.** The file lands in the right OneDrive folder. The fleet manager approves exactly as before, by moving the file; the system notices within 10 minutes.
6. **Payment.** One click on *Paid* assigns the next receipt number for the invoice's month, renames the file and moves it to its month folder.

The client works in one dashboard: lists for *needs review*, *waiting for approval*, *to pay* and *rejected*, plus a month-end page that checks the numbers run without gaps before the upload to the tax advisor.

## Key engineering decisions

| Decision | Why |
| --- | --- |
| AI only reads; code decides | Money is involved: the same invoice must always get the same treatment, and every decision must be explainable and tested |
| Structured output with a fixed JSON schema; supplier as an enum of the real supplier list | The model can only answer in the agreed format and can't invent a supplier; the answer is validated again in code |
| "Never guess" | Unclear fields come back empty or marked uncertain, and the invoice goes to a review list instead of being filed on a guess |
| Receipt numbers assigned inside one database transaction, plus a partial unique index | Two invoices paid at the same moment can never get the same number |
| Compare-and-set state changes | A double click or two parallel requests can't pay an invoice twice |
| File fingerprint (hash) checked before the AI call | Duplicates are skipped instantly and cost nothing |
| Upload first, database row second | If anything crashes halfway, the worst case is an extra file, never a lost invoice |
| Layered architecture, AI behind one small interface | Business rules stay independent of the AI provider; switching models is a change in one place |
| Microsoft sign-in restricted to one account, EU server, secrets only in server environment variables | Invoice data and bank details stay protected |

## What the real world taught me

The test month found problems no test data could have shown, and each became a rule in the system.

| What happened | What I built |
| --- | --- |
| The same invoice arrived twice as two different files | Duplicate detection by supplier, invoice number and amount; duplicates are put aside, never numbered |
| Private documents and invoices for other companies were in the shared mailbox | A recipient check: documents not addressed to the company are put aside for review |
| The supplier list said "transfer", but the invoice said "direct debit" | The payment method printed on the invoice wins, with a warning to fix the list |
| A payment reminder looked like a second invoice | Reminders are linked to their original and shown together, so nobody pays twice |
| The client wanted small fleet invoices without approval | A configurable limit: up to 100 € skips the approval step |
| The live folders were organised differently from the test data | A folder lookup that adapts to the client's real structure and name variants, checked first with a read-only script |
| A global Microsoft outage stopped email access for a day | The worker kept running the other jobs and caught up automatically afterwards |

## Results

The system has run live since December 1, 2026, and the client went from filing every invoice by hand to a few minutes of checking a day.

- **Manual filing removed:** about 3 hours a month of renaming and sorting, and the bookkeeper's month-end numbering.
- **Gap-free numbering:** receipt numbers are assigned automatically at payment, and the month-end page checks for gaps and duplicates before the tax advisor upload.
- **Fraud and error protection:** warnings for changed IBANs, duplicates, unusual amounts and payment reminders.
- **Approval without new tools:** the fleet manager keeps working in OneDrive exactly as before.
- **Extraction quality:** on one real month, about 85% of AI results matched the existing filenames on the first run, and most differences turned out to be mistakes in the human-made filenames.

## What I learned

- **Ask "why" before writing code.** Most of the value came from understanding the process: reminders, credit notes, late payments, who approves what.
- **Real data beats assumptions.** Every serious issue was found by running on real invoices and real folders, not by tests.
- **Let AI understand, let code decide.** AI is excellent at reading messy documents; decisions about money belong in code you can test and explain.
- **AI as a teammate, not a replacement.** I used AI coding assistants for repetitive code and tests. I designed the architecture and business rules myself and can explain every line that went live.

## Client testimonial

> Before the system, every incoming invoice had to be renamed, filed and numbered by hand — with around 120 invoices a month, that alone took about three hours, plus my own daily work on top. Since December the system does it: invoices are read from the mailbox, filed and numbered automatically, and I only check them.
>
> What I appreciated most about working with him: he asked very precisely how we actually work before building anything, instead of building something that doesn't fit our day-to-day. And for every extension he was upfront about what was possible and what it would cost, so I could decide for myself what was worth it.
>
> **Dr. Batol Kobeissi**, Managing Director, Kob's GmbH