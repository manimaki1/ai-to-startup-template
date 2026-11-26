# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:Mani's Team**
**Startup name:LedgerLift**
**Live site link:**

---

## Work sessions



### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Replace the generic startup template with LedgerLift's product positioning and initial accounting examples.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Change the startup pitch, brand, navigation, and example listings to describe an accounting AI agent for small businesses.
  2. Add realistic fictional examples for journal entries, trial balances, adjustments, and financial statements.
- **What worked:** LedgerLift now had a clear landing page and a set of sample accounting use cases based on fake data.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Inital Prompt

### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Build an interactive journal-entry example.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Add a daily-sales form that creates balanced debit and credit lines.
  2. Save posted transactions, display journal history, and style the workflow for mobile and desktop.
- **What worked:** Users could enter transaction details and see totals, balance status, and saved journal entries.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Journal Entries

### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Continue the accounting cycle beyond journal entries through the first five steps.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Add journal-line entry, general-ledger, trial-balance, adjustment, and transaction-analysis tools.
  2. Build account totals and previews while keeping the prototype responsive and local-only.
- **What worked:** The app could create trial balances and proposed adjustments and trace activity through the general ledger.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Step 5/8 Accounting Cycle Done

### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Complete the full eight-step accounting workflow.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Add an adjusted trial balance, financial-statement generator, closing workflow, and step progress navigation.
  2. Classify temporary and permanent accounts so the prototype can calculate reports and close the books.
- **What worked:** Users could move from transactions through adjusted balances, statements, and a closing-entry preview.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Accounting Cycle Complete - Make Adjustments

### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Add report period options for monthly, quarterly, and yearly statements.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Let users choose a statement end date and month, quarter, or year period.
  2. Filter transactions and adjustments to the selected reporting period and use the correct balance-sheet treatment.
- **What worked:** Statement preparation became period-aware and could distinguish income from balance-sheet activity.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Month, Quarter, Year Added

### Session — 2026-11-23 — driver: Mani

- **Goal for this session:** Rework the front page around the complete eight-step user journey.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Replace the prior front-page layout with a LedgerLift setup area and a step-by-step accounting workflow.
  2. Add project naming and custom account management so entries can be tailored to a fictional business.
- **What worked:** The home view better matched the product, and users could create a project and reusable account list.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Changed Front Page

### Session — 2026-11-24 — driver: Mani

- **Goal for this session:** Improve balance-sheet presentation and add complete example reports.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Split balance-sheet amounts into current and non-current assets and liabilities.
  2. Add a completed North Shore Books example with an adjusted trial balance and all main financial statements.
- **What worked:** Reports became more detailed and the example gave users a finished reference for a balanced set of statements.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Example Balance and Statements Added

### Session — 2026-11-24 — driver: Mani

- **Goal for this session:** Add periodic FIFO inventory support.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Add inventory transaction fields and an inventory-quantity workflow.
  2. Calculate and post period-end FIFO cost-of-goods-sold adjustments with periodic inventory assumptions.
- **What worked:** The prototype could recognize inventory purchases and sales and prepare FIFO closures for a selected period.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Assumes Periodic FIFO

### Session — 2026-11-24 — driver: Mani

- **Goal for this session:** Finish core usability features and prepare the prototype for a product launch demonstration.
- **Key prompts we gave Copilot** (reconstructed from the commit):
  1. Improve mobile navigation and let users post and save generated financial statements.
  2. Add a fake subscription flow and the ability to save project details locally.
- **What worked:** Users could navigate on smaller screens, save reports, and demonstrate a $30/month subscription flow without real payments.
- **What broke, and how we fixed it:** No specific issue was documented for this commit.
- **Committed?** yes — Almost Done!


## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|---|---|---|---|
| 2026-11-23 to 2026-11-25 | No code failure or significant repair was documented in the available commit history. | Compared commit diffs and checked later commits for feature changes. | No repair entry was needed. |

## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| | | |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?
2. Which parts were easy, and which were hard? Why do you think that is?
3. If a competitor had the same AI tool, how long would it take them to copy your site?
