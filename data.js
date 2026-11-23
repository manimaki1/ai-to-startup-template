// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Examples page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description) or ask Copilot to add new ones everywhere they're needed.
// ============================================================

const STARTUP = {
  name: "LedgerLift",
  tagline: "Less bookkeeping. Clearer books.",
  pitch: "LedgerLift is an accounting AI agent for small business owners. It automates journal entries, trial balances, adjusting entries, and financial statement preparation to reduce manual accounting work and make month-end easier."
};

const LISTINGS = [
  { id: 1, name: "Daily sales journal", category: "Journal entries", description: "A fictional coffee shop records $1,840 in card sales, sales tax, and processing fees in a balanced daily entry." },
  { id: 2, name: "Invoice and payment matching", category: "Accounts receivable", description: "A fictional design studio matches a $2,400 client payment to its open invoice and updates the receivables balance." },
  { id: 3, name: "Monthly expense coding", category: "Journal entries", description: "A fictional landscaping business sorts $3,275 of sample fuel, supply, and equipment receipts into expense accounts for review." },
  { id: 4, name: "Unadjusted trial balance", category: "Trial balances", description: "A fictional online shop turns its month of sample account activity into a trial balance and flags a $125 imbalance to investigate." },
  { id: 5, name: "Prepaid insurance adjustment", category: "Adjusting entries", description: "A fictional bakery spreads a $1,200 six-month insurance premium across the coverage period with a proposed monthly adjustment." },
  { id: 6, name: "Depreciation adjustment", category: "Adjusting entries", description: "A fictional repair shop gets a proposed $350 monthly equipment depreciation entry using sample figures and a straight-line estimate." },
  { id: 7, name: "Profit and loss statement", category: "Financial statements", description: "A fictional consulting business prepares a monthly income statement from sample revenue and expense balances." },
  { id: 8, name: "Balance sheet draft", category: "Financial statements", description: "A fictional neighborhood market gets a draft balance sheet organized by assets, liabilities, and owner equity, ready for review." }
];
