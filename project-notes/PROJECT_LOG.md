# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:Mani's Team**
**Startup name:LedgerLift**
**Live site link:https://manimaki1.github.io/ai-to-startup-template/**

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

1. A real database where information could actually be stored and accessed if there was a failure. The prototype just deletes everything currently if you erase so it would need somewhere to store all of the data. For a small business like mine, I think it would be pretty easy and cheap to get a database up and running. 

2. A payment system to charge clients for the subscription fee. The real version would cost money to use so there would need to be a system in place to collect payments. I would start out using stripe, which for my business would only need the basic setup that costs $0 to use and takes a cut on payments made to me.

3. I would want to add an AI agent that can review the trial balances to check for double entries or find discrepancies in any financial information. While the website is very easy to use, human error is very possible, so I'd like to avoid that as much as possible. I think this would be the most difficult and expensive task as it would cost a lot to build and maintain the AI platform and implementing it would take time to build. 

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| | | |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?
What surprised me most about building software with AI was how able copilot actually was. When building the website, I would watch the code do exactly what I has asked it to do for the webstite and then see on the website the changes it had made. I was impressed with how quickly I could make a fix on something that I didn't want. 

2. Which parts were easy, and which were hard? Why do you think that is?
The easy part was making small fixes to little things on the website that I could see were either not working or I didn't like, such as changing the colour or fixing a button that wouldn't work. The harder part was when a process wasn't working, figuring out where it went wrong and how to get copilot to fix the issue. There was multiple times where I needed to make the process very specific and it would take multiple prompts to get copilot to make what I actually needed. For example, because the site is desgined for small businesses, I wanted it to assume a periodic FIFO inventory system. It took many prompts to get copilot to do this without messing with the rest of the process. I think the difference in the difficulty is mainly just the tasks I asked it to do. Fixing a button that doesn't work is very simple, but implementing an inventory system into an entire process is a more daunting task. 

3. If a competitor had the same AI tool, how long would it take them to copy your site?
It took me around 6 hours to get my site to what it is now so I would assume someone with similar intelligence to my own, it would take them roughly the same. However, with all my ideas that I would want it a real model of my website, it would take many more hours. 