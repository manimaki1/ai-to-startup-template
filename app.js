// ============================================================
// app.js — what your site DOES.
// Plain JavaScript, no libraries, no installs.
// It uses STARTUP and LISTINGS from data.js (loaded first).
// ============================================================

(function () {
  "use strict";

  // ----------------------------------------------------------
  // 1. Saving things in the browser (localStorage).
  //    This only remembers things on THIS browser on THIS device.
  //    Your teammates and your customers will NOT see it.
  //    A real product would need a server and a database for that.
  // ----------------------------------------------------------
  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback; // storage blocked or broken: just carry on
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // storage blocked (e.g. private window): ignore
      }
    }
  };

  let savedIds = storage.get("savedIds", []);
  let projectName = storage.get("ledgerliftProjectName", "");
  let projectAccounts = storage.get("ledgerliftProjectAccounts", []);

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;
  document.getElementById("value-proposition").textContent = STARTUP.value;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
  const siteMenu = document.getElementById("site-menu");

  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll(".site-menu nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    siteMenu.open = false;

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);

  // ----------------------------------------------------------
  // 4. Explore page: build one card per listing.
  //    We use textContent (not innerHTML) so text is always shown
  //    as text — a basic security habit.
  // ----------------------------------------------------------
  const grid = document.getElementById("listing-grid");
  const searchBox = document.getElementById("search-box");
  const emptyMessage = document.getElementById("empty-message");
  const savedCount = document.getElementById("saved-count");

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;

    const isSaved = savedIds.indexOf(item.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = isSaved ? "Saved ✓" : "Save";
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    button.addEventListener("click", function () {
      toggleSaved(item.id);
    });

    card.append(tag, title, text);

    if (item.id === 1) {
      const useButton = document.createElement("a");
      useButton.className = "button";
      useButton.href = "#daily-sales";
      useButton.textContent = "Use this example";
      useButton.style.marginRight = "8px";
      card.append(useButton);
    }

    card.append(button);
    return card;
  }

  function toggleSaved(id) {
    if (savedIds.indexOf(id) === -1) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set("savedIds", savedIds);
    renderListings();
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const matches = LISTINGS.filter(function (item) {
      const text = (item.name + " " + item.category + " " + item.description).toLowerCase();
      return text.indexOf(query) !== -1;
    });

    grid.replaceChildren.apply(grid, matches.map(makeCard));
    const hasListings = LISTINGS.length > 0;
    searchBox.closest("label").hidden = !hasListings;
    savedCount.hidden = !hasListings;
    grid.hidden = !hasListings;
    emptyMessage.hidden = hasListings && matches.length > 0;
    if (hasListings && matches.length === 0) {
      emptyMessage.textContent = "Nothing matches your search.";
    }
    savedCount.textContent = savedIds.length === 0
      ? "Tap Save on anything you like."
      : "You've saved " + savedIds.length + " item(s) on this device.";
  }

  searchBox.addEventListener("input", renderListings);

  // ----------------------------------------------------------
  // 5. Daily sales journal: calculate a balanced example entry.
  // ----------------------------------------------------------
  const salesForm = document.getElementById("sales-form");
  const salesDate = document.getElementById("sales-date");
  const journalInputLines = document.getElementById("journal-input-lines");
  const addJournalLine = document.getElementById("add-journal-line");
  const entryDate = document.getElementById("entry-date");
  const entryLines = document.getElementById("entry-lines");
  const debitTotal = document.getElementById("debit-total");
  const creditTotal = document.getElementById("credit-total");
  const balanceStatus = document.getElementById("balance-status");
  const descriptionInput = document.getElementById("transaction-description");
  const formStatus = document.getElementById("form-status");
  const journalHistory = document.getElementById("journal-history");
  const journalEmpty = document.getElementById("journal-empty");
  const clearJournal = document.getElementById("clear-journal");
  const trialBalanceTable = document.getElementById("trial-balance-table");
  const trialBalanceEmpty = document.getElementById("trial-balance-empty");
  const trialBalanceLines = document.getElementById("trial-balance-lines");
  const trialDebitTotal = document.getElementById("trial-debit-total");
  const trialCreditTotal = document.getElementById("trial-credit-total");
  const trialBalanceStatus = document.getElementById("trial-balance-status");
  const adjustedTrialBalanceTable = document.getElementById("adjusted-trial-balance-table");
  const adjustedTrialBalanceEmpty = document.getElementById("adjusted-trial-balance-empty");
  const adjustedTrialBalanceLines = document.getElementById("adjusted-trial-balance-lines");
  const adjustedTrialDebitTotal = document.getElementById("adjusted-trial-debit-total");
  const adjustedTrialCreditTotal = document.getElementById("adjusted-trial-credit-total");
  const adjustedTrialBalanceStatus = document.getElementById("adjusted-trial-balance-status");
  const generalLedgerTable = document.getElementById("general-ledger-table");
  const generalLedgerEmpty = document.getElementById("general-ledger-empty");
  const generalLedgerLines = document.getElementById("general-ledger-lines");
  const adjustmentForm = document.getElementById("adjustment-form");
  const adjustmentText = document.getElementById("adjustment-text");
  const adjustmentDate = document.getElementById("adjustment-date");
  const adjustmentStatus = document.getElementById("adjustment-status");
  const adjustmentPreview = document.getElementById("adjustment-preview");
  const adjustmentTitle = document.getElementById("adjustment-title");
  const adjustmentExplanation = document.getElementById("adjustment-explanation");
  const adjustmentLines = document.getElementById("adjustment-lines");
  const addAdjustment = document.getElementById("add-adjustment");
  const adjustmentTable = document.getElementById("adjustment-table");
  const adjustmentTableEmpty = document.getElementById("adjustment-table-empty");
  const adjustmentTableLines = document.getElementById("adjustment-table-lines");
  const clearAdjustments = document.getElementById("clear-adjustments");
  const statementType = document.getElementById("statement-type");
  const statementPeriod = document.getElementById("statement-period");
  const statementEndDate = document.getElementById("statement-end-date");
  const financialStatementOutput = document.getElementById("financial-statement-output");
  const statementPostAction = document.getElementById("statement-post-action");
  const postFinancialStatement = document.getElementById("post-financial-statement");
  const statementPostStatus = document.getElementById("statement-post-status");
  const postedStatementsEmpty = document.getElementById("posted-statements-empty");
  const postedStatementsList = document.getElementById("posted-statements-list");
  const inventoryPeriodicControls = document.getElementById("inventory-periodic-controls");
  const inventoryPeriodicLines = document.getElementById("inventory-periodic-lines");
  const postInventoryFifo = document.getElementById("post-inventory-fifo");
  const inventoryPeriodicStatus = document.getElementById("inventory-periodic-status");
  const projectNameForm = document.getElementById("project-name-form");
  const projectNameInput = document.getElementById("project-name");
  const saveProjectButton = document.getElementById("save-project-button");
  const projectStatus = document.getElementById("project-status");
  const projectAccountForm = document.getElementById("project-account-form");
  const projectAccountNameInput = document.getElementById("project-account-name");
  const projectAccountTypeInput = document.getElementById("project-account-type");
  const projectAccountStatus = document.getElementById("project-account-status");
  const projectAccountHeading = document.getElementById("project-account-heading");
  const projectAccountEmpty = document.getElementById("project-account-empty");
  const projectAccountList = document.getElementById("project-account-list");
  const accountOptions = document.getElementById("account-options");
  const closeBooksButton = document.getElementById("close-books-button");
  const closeBooksStatus = document.getElementById("close-books-status");
  const permanentAccountsTable = document.getElementById("permanent-accounts-table");
  const permanentAccountsEmpty = document.getElementById("permanent-accounts-empty");
  const permanentAccountLines = document.getElementById("permanent-account-lines");
  const startDemoSubscription = document.getElementById("start-demo-subscription");
  const cancelDemoSubscription = document.getElementById("cancel-demo-subscription");
  const demoSubscriptionStatus = document.getElementById("demo-subscription-status");

  if (storage.get("ledgerDataVersion", 0) < 2) {
    savedIds = [];
    storage.set("savedIds", []);
    storage.set("salesJournalTransactions", []);
    storage.set("adjustments", []);
    storage.set("ledgerDataVersion", 2);
  }
  let postedTransactions = storage.get("salesJournalTransactions", []);
  let adjustments = storage.get("adjustments", []);
  let inventoryFifoClosures = storage.get("inventoryFifoClosures", {});
  let inventoryPeriodCounts = storage.get("inventoryPeriodCounts", {});
  let postedFinancialStatements = storage.get("postedFinancialStatements", []);
  let demoSubscriptionActive = storage.get("ledgerliftDemoSubscriptionActive", false);

  function renderDemoSubscription() {
    startDemoSubscription.hidden = demoSubscriptionActive;
    cancelDemoSubscription.hidden = !demoSubscriptionActive;
    saveProjectButton.disabled = !demoSubscriptionActive;
    demoSubscriptionStatus.textContent = demoSubscriptionActive
      ? "Demo subscription active at $100/month. No real payment has been made."
      : "No active demo subscription.";
  }

  function invalidateInventoryClosuresFromDate(date) {
    let invalidated = false;
    Object.keys(inventoryFifoClosures).forEach(function (key) {
      const closure = inventoryFifoClosures[key];
      if (closure.periodEnd < date) return;
      delete inventoryFifoClosures[key];
      const adjustmentId = "periodic-fifo-" + key;
      adjustments = adjustments.filter(function (adjustment) {
        return adjustment.id !== adjustmentId;
      });
      invalidated = true;
    });
    if (!invalidated) return;

    storage.set("adjustments", adjustments);
    storage.set("inventoryFifoClosures", inventoryFifoClosures);
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
  }

  function renameCombinedCashAccount(entries) {
    let changed = false;
    entries.forEach(function (entry) {
      entry.lines.forEach(function (line) {
        if (line[0] === "Cash & Bank") {
          line[0] = "Cash";
          changed = true;
        }
      });
    });
    return changed;
  }

  if (renameCombinedCashAccount(postedTransactions)) {
    storage.set("salesJournalTransactions", postedTransactions);
  }
  if (renameCombinedCashAccount(adjustments)) {
    storage.set("adjustments", adjustments);
  }

  const analyzerForm = document.getElementById("analyzer-form");
  const transactionText = document.getElementById("transaction-text");
  const analyzerStatus = document.getElementById("analyzer-status");
  const analysisPreview = document.getElementById("analysis-preview");
  const analysisTitle = document.getElementById("analysis-title");
  const analysisExplanation = document.getElementById("analysis-explanation");
  const analysisLines = document.getElementById("analysis-lines");
  const useAnalyzedEntry = document.getElementById("use-analyzed-entry");
  let analyzedTransaction = null;
  let analyzedAdjustment = null;

  function money(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(value);
  }

  const accountGroupOrder = ["Assets", "Liabilities", "Equity", "Revenue", "Expenses", "Other / Unclassified"];

  function isPpeAccount(account) {
    const projectAccount = findProjectAccount(account);
    if (projectAccount && projectAccount.type === "Property, Plant, and Equipment") return true;
    if (projectAccount && projectAccount.type === "Current Assets") return false;
    if (projectAccount && projectAccount.type === "Non-current Assets") return true;
    return /\b(vehicles?|machinery|equipment|land|buildings?|furniture)\b|accumulated depreciation/i.test(account);
  }

  function findProjectAccount(account) {
    const normalizedName = account.trim().toLowerCase();
    return projectAccounts.find(function (item) {
      return item.name.trim().toLowerCase() === normalizedName;
    });
  }

  function accountGroup(account) {
    const projectAccount = findProjectAccount(account);
    if (projectAccount) {
      if (projectAccount.type === "Property, Plant, and Equipment"
        || projectAccount.type === "Current Assets"
        || projectAccount.type === "Non-current Assets") {
        return "Assets";
      }
      if (projectAccount.type === "Current Liabilities"
        || projectAccount.type === "Non-current Liabilities") {
        return "Liabilities";
      }
      return projectAccount.type;
    }

    const name = account.toLowerCase();
    if (/accumulated (depreciation|amortization)|allowance for doubtful|accounts receivable|receivable|cash|checking|savings|bank|inventory|raw materials?|prepaid|machinery|equipment|vehicle|building|land|furniture|supplies on hand/.test(name)) {
      return "Assets";
    }
    if (/payable|loan|unearned revenue|deferred.*revenue|accrued.*(wage|salary|payroll)|accrued liabilit|liabilit/.test(name)) {
      return "Liabilities";
    }
    if (/equity|capital|retained earnings|common stock|owner|drawings|dividend/.test(name)) {
      return "Equity";
    }
    if (/revenue|income|sales|fees earned/.test(name)) {
      return "Revenue";
    }
    if (/expense|depreciation|amortization|bad debt|cost of goods sold|cogs|utilities|rent|wages|salary|payroll|insurance|marketing|advertising|office supplies/.test(name)) {
      return "Expenses";
    }
    return "Other / Unclassified";
  }

  function balanceSheetClassification(account) {
    const projectAccount = findProjectAccount(account);
    if (projectAccount) {
      if (projectAccount.type === "Current Assets" || projectAccount.type === "Non-current Assets") {
        return projectAccount.type;
      }
      if (projectAccount.type === "Property, Plant, and Equipment") return "Non-current Assets";
      if (projectAccount.type === "Current Liabilities" || projectAccount.type === "Non-current Liabilities") {
        return projectAccount.type;
      }
    }

    if (accountGroup(account) === "Assets") {
      return isPpeAccount(account) ? "Non-current Assets" : "Current Assets";
    }
    if (accountGroup(account) === "Liabilities") {
      if (/\b(current portion|short[- ]term)\b/i.test(account)) return "Current Liabilities";
      return /\b(long[- ]term|non[- ]current|mortgages?|loans?|notes payable)\b/i.test(account)
        ? "Non-current Liabilities"
        : "Current Liabilities";
    }
    return null;
  }

  function renderAccountOptions() {
    accountOptions.querySelectorAll("[data-project-account]").forEach(function (option) {
      option.remove();
    });

    const existing = new Set(Array.prototype.map.call(accountOptions.options, function (option) {
      return option.value.trim().toLowerCase();
    }));
    projectAccounts.forEach(function (account) {
      if (existing.has(account.name.trim().toLowerCase())) return;
      const option = document.createElement("option");
      option.value = account.name;
      option.dataset.projectAccount = "true";
      accountOptions.append(option);
    });
  }

  function renderProjectAccounts() {
    projectAccountHeading.textContent = projectName
      ? projectName + " — chart of accounts"
      : "Project accounts";
    projectAccountEmpty.hidden = projectAccounts.length > 0;
    projectAccountList.replaceChildren();

    projectAccounts.forEach(function (account) {
      const item = document.createElement("li");
      item.className = "project-account-row";

      const details = document.createElement("span");
      details.textContent = account.name + " — " + account.type;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "button secondary project-account-remove";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", "Remove " + account.name);
      removeButton.addEventListener("click", function () {
        projectAccounts = projectAccounts.filter(function (savedAccount) {
          return savedAccount.name !== account.name;
        });
        storage.set("ledgerliftProjectAccounts", projectAccounts);
        renderProjectAccounts();
        renderAccountOptions();
        renderPostedTransactions();
      });

      item.append(details, removeButton);
      projectAccountList.append(item);
    });
  }

  function getAccountBalances() {
    const balances = {};
    function addLines(lines) {
      lines.forEach(function (line) {
        const account = line[0].trim();
        if (!balances[account]) balances[account] = { debit: 0, credit: 0 };
        balances[account].debit += Number(line[1]) || 0;
        balances[account].credit += Number(line[2]) || 0;
      });
    }

    postedTransactions.forEach(function (transaction) { addLines(transaction.lines); });
    adjustments.forEach(function (adjustment) { addLines(adjustment.lines); });
    return balances;
  }

  function todayForInput() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60 * 1000).toISOString().slice(0, 10);
  }

  function extractAmount(text) {
    const amountMatch = text.match(/\$\s*(\d+(?:,\d{3})*(?:\.\d{1,2})?)|(\d+(?:,\d{3})*(?:\.\d{1,2})?)\s*(?:dollars?|usd)/i);
    if (!amountMatch) return null;
    return Number((amountMatch[1] || amountMatch[2]).replace(/,/g, ""));
  }

  function getInventoryTransactionType(text) {
    const lower = text.toLowerCase();
    if (!/\b(inventory|goods for sale|goods to sell|items for resale|products?)\b/.test(lower)) {
      return null;
    }
    if (/\b(opening inventory|beginning inventory)\b/.test(lower)) return "opening";
    if (/\b(sell|sells|selling|sold|sale|sales)\b/.test(lower)) return "sale";
    if (/\b(buy|buys|bought|purchase|purchases|purchased|acquire|acquires|acquired)\b/.test(lower)) {
      return "purchase";
    }
    return null;
  }

  function getInventoryEvent(text, type, amount) {
    const quantityPatterns = [
      /\b(\d+(?:\.\d+)?)\s+(?:units?|items?|pieces?)\s+of\s+([a-z][a-z0-9]*(?:[\s-]+[a-z][a-z0-9]*){0,4}?)(?=\s+(?:for|at|from|to|in|inventory|worth|costing|cost)\b|[,.;]|$)/i,
      /\b(\d+(?:\.\d+)?)\s+([a-z][a-z0-9]*(?:[\s-]+[a-z][a-z0-9]*){0,3}?)(?=\s+(?:for|at|from|to|in|inventory|worth|costing|cost)\b|[,.;]|$)/i
    ];
    let match = null;
    for (const pattern of quantityPatterns) {
      match = pattern.exec(text);
      if (match && !/\$\s*$/.test(text.slice(0, match.index))) break;
      match = null;
    }

    if (!match || Number(match[1]) <= 0) {
      return {
        error: "For inventory transactions, include a positive quantity and item type in the description, such as \"Bought 5 widgets for $100.\""
      };
    }
    return {
      type: type,
      item: match[2].trim(),
      quantity: Number(match[1]),
      totalCost: type === "sale" ? 0 : amount
    };
  }

  function analyzeAdjustmentText(text) {
    const lower = text.toLowerCase();
    const amount = extractAmount(text);
    if (!amount || amount <= 0) {
      return { error: "Include a positive dollar amount, such as $350 or 350 dollars." };
    }

    let debit;
    let credit;
    let explanation;

    if (/prepaid|insurance|rent|supplies/.test(lower) && /used|expired|consumed|expense|month|period/.test(lower)) {
      if (/supplies/.test(lower)) {
        debit = "Office Supplies Expense";
        credit = "Office Supplies on Hand";
        explanation = "Consumed supplies become an expense and reduce the supplies asset.";
      } else if (/insurance/.test(lower)) {
        debit = "Insurance Expense";
        credit = "Prepaid Expenses";
        explanation = "The expired portion of prepaid insurance becomes insurance expense.";
      } else {
        debit = "Rent & Utilities";
        credit = "Prepaid Expenses";
        explanation = "The expired portion of prepaid rent becomes rent expense.";
      }
    } else if (/receivable|accrued revenue|earned.*not|service.*not paid/.test(lower)) {
      debit = "Accounts Receivable";
      credit = "Service Revenue / Fees Earned";
      explanation = "Revenue earned but not yet billed increases accounts receivable.";
    } else if (/accrued|owed|payable|earned.*employee|wage|salary/.test(lower)) {
      if (!/wage|salary|payroll|employee/.test(lower)) {
        return { error: "This adjustment needs an account pair that isn't in the supported chart. Try payroll, prepaid expenses, unearned revenue, depreciation, or amortization." };
      }
      debit = "Payroll / Salaries & Wages";
      credit = "Tax & Payroll Liabilities";
      explanation = "The expense has been incurred but is not yet paid, so a liability is recorded.";
    } else if (/unearned|deferred|advance|prepayment/.test(lower)) {
      debit = "Deferred (Unearned) Revenue";
      credit = /service|consult|fee/.test(lower) ? "Service Revenue / Fees Earned" : "Sales Revenue";
      explanation = "Earned unearned revenue reduces the liability and recognizes revenue.";
    } else if (/amortization|amortize/.test(lower)) {
      debit = "Amortization Expense";
      credit = "Accumulated Amortization";
      explanation = "Amortization records an expense and reduces the related intangible asset.";
    } else if (/depreciation|depreciate/.test(lower)) {
      debit = "Depreciation Expense";
      credit = "Accumulated Depreciation";
      explanation = "Depreciation records an expense and increases the contra-asset account.";
    } else {
      return { error: "Could not identify a supported adjustment. Try prepaid expenses, accrued payroll, deferred revenue, depreciation, or amortization." };
    }

    return {
      amount: amount,
      debit: debit,
      credit: credit,
      description: text.trim().slice(0, 80),
      explanation: explanation
    };
  }

  function analyzeTransactionText(text) {
    const lower = text.toLowerCase();
    const inventoryType = getInventoryTransactionType(text);
    const amount = extractAmount(text);

    if (!amount || amount <= 0) {
      return {
        error: "Include a positive dollar amount, such as $450 or 450 dollars."
      };
    }
    const inventoryEvent = inventoryType ? getInventoryEvent(text, inventoryType, amount) : null;
    if (inventoryEvent && inventoryEvent.error) return inventoryEvent;

    let debit;
    let credit;
    let explanation;
    const paidOnCredit = /on credit|on account|invoice|bill/.test(lower);
    const purchasedPpe = /\b(buy|buys|bought|purchase|purchases|purchased|acquire|acquires|acquired)\b/.test(lower)
      && /\b(car|vehicle|automobile|auto|truck|van|machine|machinery|equipment|land|building|buildings)\b/.test(lower)
      && !/\b(repair|maintenance)\b/.test(lower);

    if (purchasedPpe) {
      if (/\b(car|vehicle|automobile|auto|truck|van)\b/.test(lower)) {
        debit = "Vehicles";
      } else if (/\b(machine|machinery|equipment)\b/.test(lower)) {
        debit = "Machinery and Equipment";
      } else if (/\b(land)\b/.test(lower)) {
        debit = "Land";
      } else {
        debit = "Buildings";
      }
      credit = /loan|borrow|financ/.test(lower)
        ? "Loans / Notes Payable"
        : paidOnCredit
          ? "Accounts Payable"
          : "Cash";
      explanation = "The property, plant, or equipment purchase is recorded as an asset against cash or the related liability.";
    } else if (/loan|borrow/.test(lower)) {
      debit = "Cash";
      credit = "Loans / Notes Payable";
      explanation = "Borrowing money increases cash and creates a loan liability.";
    } else if (/owner|capital|investment|invest/.test(lower) && /contribut|invest|deposit/.test(lower)) {
      debit = "Cash";
      credit = /share|stock/.test(lower) ? "Common Stock" : "Owner's Capital";
      explanation = "Owner investment increases cash and owner's equity.";
    } else if (/customer|client/.test(lower) && /paid|payment|collected|received/.test(lower) && /invoice|receivable|on account/.test(lower)) {
      debit = "Cash";
      credit = "Accounts Receivable";
      explanation = "Receiving payment from a customer reduces accounts receivable and increases cash.";
    } else if (/sold|sale|sell|sales|revenue|service|consult|fee/.test(lower)) {
      debit = /credit|invoice|on account|billed/.test(lower) ? "Accounts Receivable" : "Cash";
      credit = /service|consult|fee/.test(lower) ? "Service Revenue / Fees Earned" : "Sales Revenue";
      explanation = /credit|invoice|on account|billed/.test(lower)
        ? "The sale creates accounts receivable and records revenue."
        : "The cash sale records revenue.";
    } else if (/paid|payment|buy|bought|purchase|expense|rent|utilities|supplies|inventory|raw materials?|bill|invoice|advertis|market|payroll|salary|wage|insurance|cogs|cost of goods sold/.test(lower)) {
      if (/raw materials?/.test(lower)) {
        debit = "Raw Materials";
        credit = paidOnCredit ? "Accounts Payable" : "Cash";
        explanation = "Raw material purchases are recorded as an asset against cash or accounts payable.";
      } else if (inventoryType === "purchase" || inventoryType === "opening") {
        debit = "Inventory";
        credit = inventoryType === "opening"
          ? "Opening Balance Equity"
          : paidOnCredit
            ? "Accounts Payable"
            : "Cash";
        explanation = inventoryType === "opening"
          ? "Opening inventory is recorded as an asset against opening balance equity."
          : paidOnCredit
            ? "Inventory bought on credit increases inventory and accounts payable."
            : "Buying inventory increases inventory and reduces cash.";
      } else if (/rent|utilit/.test(lower)) {
        debit = "Rent & Utilities";
        credit = paidOnCredit ? "Accounts Payable" : "Cash";
        explanation = paidOnCredit
          ? "Rent or utilities incurred on credit creates an expense and accounts payable."
          : "Paying rent or utilities records an expense and reduces cash.";
      } else if (/advertis|market|promotion/.test(lower)) {
        debit = "Marketing & Advertising";
        credit = paidOnCredit ? "Accounts Payable" : "Cash";
        explanation = "Marketing costs are recorded as an expense against cash or accounts payable.";
      } else if (/payroll|salary|wage|employee/.test(lower)) {
        debit = "Payroll / Salaries & Wages";
        credit = paidOnCredit || /owed|accrued/.test(lower) ? "Tax & Payroll Liabilities" : "Cash";
        explanation = "Payroll is recorded as an expense against cash or payroll liabilities.";
      } else if (/insurance/.test(lower)) {
        debit = /prepaid|advance/.test(lower) ? "Prepaid Expenses" : "Insurance Expense";
        credit = paidOnCredit ? "Accounts Payable" : "Cash";
        explanation = "Insurance purchased is recorded as a prepaid asset or expense against cash or accounts payable.";
      } else if (/supplies|office/.test(lower)) {
        debit = /used|consumed|expense/.test(lower) ? "Office Supplies Expense" : "Office Supplies on Hand";
        credit = paidOnCredit ? "Accounts Payable" : "Cash";
        explanation = "Office supplies are recorded as an asset or expense against cash or accounts payable.";
      } else if (/cogs|cost of goods sold/.test(lower)) {
        debit = "Cost of Goods Sold (COGS)";
        credit = "Inventory";
        explanation = "The cost of items sold is recorded as an expense and reduces inventory.";
      } else if (/service|consult|fee/.test(lower)) {
        debit = paidOnCredit ? "Accounts Receivable" : "Cash";
        credit = "Service Revenue / Fees Earned";
        explanation = "Service income is recorded against cash or accounts receivable.";
      } else if (/sale|sold|customer|product/.test(lower)) {
        debit = paidOnCredit ? "Accounts Receivable" : "Cash";
        credit = "Sales Revenue";
        explanation = "Sales income is recorded against cash or accounts receivable.";
      } else {
        return { error: "Could not identify an account pair. Add the transaction manually using the chart of accounts." };
      }
    } else if (/customer|client|sale|sold|service|revenue/.test(lower)) {
      debit = /credit|invoice|on account|billed/.test(lower) ? "Accounts Receivable" : "Cash";
      credit = /service|consult|fee/.test(lower) ? "Service Revenue / Fees Earned" : "Sales Revenue";
      explanation = /credit|invoice|on account|billed/.test(lower)
        ? "The sale creates accounts receivable and records revenue."
        : "The cash sale records revenue.";
    } else {
      return { error: "Could not identify an account pair. Add the transaction manually using the chart of accounts." };
    }

    const result = {
      amount: amount,
      debit: debit,
      credit: credit,
      description: text.trim().slice(0, 80),
      explanation: explanation
    };
    if (inventoryEvent) {
      result.inventoryEvent = inventoryEvent;
      result.explanation += " FIFO tracks " + inventoryEvent.quantity + " " + inventoryEvent.item + ".";
    }
    return result;
  }

  function renderAnalyzedTransaction() {
    const text = transactionText.value.trim();
    const result = analyzeTransactionText(text);

    if (result.error) {
      analysisPreview.hidden = true;
      analyzerStatus.textContent = result.error;
      return;
    }

    analyzedTransaction = result;
    analyzerStatus.textContent = "Transaction analyzed";
    analysisPreview.hidden = false;
    analysisTitle.textContent = result.description;
    analysisExplanation.textContent = result.explanation;
    analysisLines.replaceChildren();

    const lines = result.lines || [
      [result.debit, result.amount, 0],
      [result.credit, 0, result.amount]
    ];
    lines.forEach(function (line) {
      const row = document.createElement("tr");
      const account = document.createElement("td");
      const debit = document.createElement("td");
      const credit = document.createElement("td");
      account.textContent = line[0];
      debit.textContent = line[1] ? money(line[1]) : "\u2014";
      credit.textContent = line[2] ? money(line[2]) : "\u2014";
      row.append(account, debit, credit);
      analysisLines.append(row);
    });

  }

  function addJournalEntryLine() {
    const row = document.createElement("tr");
    const accountCell = document.createElement("td");
    const debitCell = document.createElement("td");
    const creditCell = document.createElement("td");
    const actionCell = document.createElement("td");

    const account = document.createElement("input");
    account.type = "text";
    account.className = "journal-account";
    account.maxLength = 80;
    account.setAttribute("list", "account-options");
    account.placeholder = "Account name";
    account.setAttribute("aria-label", "Account name");
    account.required = true;

    const debit = document.createElement("input");
    debit.type = "number";
    debit.className = "journal-debit";
    debit.min = "0";
    debit.step = "0.01";
    debit.placeholder = "0.00";
    debit.inputMode = "decimal";
    debit.setAttribute("aria-label", "Debit amount");

    const credit = document.createElement("input");
    credit.type = "number";
    credit.className = "journal-credit";
    credit.min = "0";
    credit.step = "0.01";
    credit.placeholder = "0.00";
    credit.inputMode = "decimal";
    credit.setAttribute("aria-label", "Credit amount");

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-journal-line";
    remove.textContent = "\u00d7";
    remove.setAttribute("aria-label", "Remove journal entry line");
    remove.addEventListener("click", function () {
      if (journalInputLines.rows.length <= 2) return;
      row.remove();
      updateRemoveLineButtons();
      updateSalesEntry();
    });

    accountCell.append(account);
    debitCell.append(debit);
    creditCell.append(credit);
    actionCell.append(remove);
    row.append(accountCell, debitCell, creditCell, actionCell);
    journalInputLines.append(row);
    updateRemoveLineButtons();
    updateSalesEntry();
  }

  function updateRemoveLineButtons() {
    const canRemove = journalInputLines.rows.length > 2;
    journalInputLines.querySelectorAll(".remove-journal-line").forEach(function (button) {
      button.disabled = !canRemove;
    });
  }

  function getDraftEntry() {
    const lines = [];
    let debits = 0;
    let credits = 0;
    let hasInvalidLine = false;

    Array.prototype.forEach.call(journalInputLines.rows, function (row) {
      const account = row.querySelector(".journal-account").value.trim();
      const debit = Math.round((Number(row.querySelector(".journal-debit").value) || 0) * 100) / 100;
      const credit = Math.round((Number(row.querySelector(".journal-credit").value) || 0) * 100) / 100;
      if (!account || (debit > 0 && credit > 0) || (debit <= 0 && credit <= 0)) {
        hasInvalidLine = true;
      }
      debits += debit;
      credits += credit;
      lines.push([account, debit, credit]);
    });

    return {
      lines: lines,
      debits: Math.round(debits * 100) / 100,
      credits: Math.round(credits * 100) / 100,
      hasInvalidLine: hasInvalidLine
    };
  }

  function updateSalesEntry() {
    const draft = getDraftEntry();
    const difference = draft.debits - draft.credits;
    entryLines.replaceChildren();

    draft.lines.forEach(function (line) {
      const row = document.createElement("tr");
      const account = document.createElement("td");
      const debit = document.createElement("td");
      const credit = document.createElement("td");
      account.textContent = line[0] || "Account";
      debit.textContent = line[1] ? money(line[1]) : "\u2014";
      credit.textContent = line[2] ? money(line[2]) : "\u2014";
      row.append(account, debit, credit);
      entryLines.append(row);
    });

    debitTotal.textContent = money(draft.debits);
    creditTotal.textContent = money(draft.credits);
    const dateText = salesDate.value
      ? new Date(salesDate.value + "T00:00:00").toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        })
      : "Select a date";
    entryDate.textContent = dateText;

    const isBalanced = !draft.hasInvalidLine && draft.debits > 0 && Math.abs(difference) < 0.005;
    balanceStatus.textContent = isBalanced
      ? "Balanced \u2713"
      : draft.hasInvalidLine
        ? "Add an account and either a debit or a credit to each line."
        : "Needs review: " + money(Math.abs(difference)) + " difference";
    balanceStatus.classList.toggle("unbalanced", !isBalanced);
  }

  function createEntry() {
    return getDraftEntry().lines;
  }

  function renderPostedTransactions() {
    journalHistory.replaceChildren();
    journalEmpty.hidden = postedTransactions.length > 0;
    clearJournal.hidden = postedTransactions.length === 0;

    postedTransactions.slice().reverse().forEach(function (transaction) {
      const entry = document.createElement("article");
      entry.className = "posted-entry";

      const header = document.createElement("div");
      header.className = "posted-entry-header";

      const heading = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = transaction.description;
      const date = document.createElement("span");
      date.textContent = new Date(transaction.date + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      heading.append(title, date);

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-entry";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", function () {
        postedTransactions = postedTransactions.filter(function (item) {
          return item.id !== transaction.id;
        });
        storage.set("salesJournalTransactions", postedTransactions);
        if (transaction.inventoryEvent) invalidateInventoryClosuresFromDate(transaction.date);
        renderPostedTransactions();
      });
      header.append(heading, deleteButton);

      const table = document.createElement("table");
      table.innerHTML = "<thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>";
      const tbody = document.createElement("tbody");

      transaction.lines.forEach(function (line) {
        const row = document.createElement("tr");
        const account = document.createElement("td");
        const debit = document.createElement("td");
        const credit = document.createElement("td");
        account.textContent = line[0];
        debit.textContent = line[1] ? money(line[1]) : "\u2014";
        credit.textContent = line[2] ? money(line[2]) : "\u2014";
        row.append(account, debit, credit);
        tbody.append(row);
      });

      table.append(tbody);
      entry.append(header, table);
      journalHistory.append(entry);
    });

    renderGeneralLedger();
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
  }

  function renderGeneralLedger() {
    const accountBalances = {};
    const groups = {};
    accountGroupOrder.forEach(function (group) {
      groups[group] = [];
    });
    generalLedgerLines.replaceChildren();

    postedTransactions.slice().forEach(function (transaction) {
      transaction.lines.forEach(function (line) {
        const account = line[0].trim();
        const debit = Number(line[1]) || 0;
        const credit = Number(line[2]) || 0;
        accountBalances[account] = (accountBalances[account] || 0) + debit - credit;

        const row = document.createElement("tr");
        const date = document.createElement("td");
        const description = document.createElement("td");
        const accountCell = document.createElement("td");
        const debitCell = document.createElement("td");
        const creditCell = document.createElement("td");
        const balanceCell = document.createElement("td");

        date.textContent = new Date(transaction.date + "T00:00:00").toLocaleDateString("en-US");
        description.textContent = transaction.description;
        accountCell.textContent = account;
        debitCell.textContent = debit ? money(debit) : "\u2014";
        creditCell.textContent = credit ? money(credit) : "\u2014";
        balanceCell.textContent = money(accountBalances[account]);
        row.append(date, description, accountCell, debitCell, creditCell, balanceCell);
        groups[accountGroup(account)].push(row);
      });
    });

    accountGroupOrder.forEach(function (group) {
      if (groups[group].length === 0) return;
      const heading = document.createElement("tr");
      heading.className = "account-group-heading";
      const headingCell = document.createElement("th");
      headingCell.colSpan = 6;
      headingCell.textContent = group;
      heading.append(headingCell);
      generalLedgerLines.append(heading);
      groups[group].forEach(function (row) {
        generalLedgerLines.append(row);
      });
    });

    const hasEntries = postedTransactions.length > 0;
    generalLedgerTable.hidden = !hasEntries;
    generalLedgerEmpty.hidden = hasEntries;
  }

  function renderAdjustmentWorksheet() {
    const unadjusted = {};
    const adjustmentTotals = {};

    postedTransactions.forEach(function (transaction) {
      transaction.lines.forEach(function (line) {
        const account = line[0].trim();
        if (!unadjusted[account]) unadjusted[account] = { debit: 0, credit: 0 };
        unadjusted[account].debit += Number(line[1]) || 0;
        unadjusted[account].credit += Number(line[2]) || 0;
      });
    });

    adjustments.forEach(function (adjustment) {
      adjustment.lines.forEach(function (line) {
        const account = line[0].trim();
        if (!adjustmentTotals[account]) adjustmentTotals[account] = { debit: 0, credit: 0 };
        adjustmentTotals[account].debit += Number(line[1]) || 0;
        adjustmentTotals[account].credit += Number(line[2]) || 0;
      });
    });

    const accounts = {};
    Object.keys(unadjusted).forEach(function (account) { accounts[account] = true; });
    Object.keys(adjustmentTotals).forEach(function (account) { accounts[account] = true; });

    adjustmentTableLines.replaceChildren();
    Object.keys(accounts).sort(function (a, b) { return a.localeCompare(b); }).forEach(function (account) {
      const before = unadjusted[account] || { debit: 0, credit: 0 };
      const changes = adjustmentTotals[account] || { debit: 0, credit: 0 };
      const net = before.debit - before.credit + changes.debit - changes.credit;
      const adjustedDebit = net > 0 ? net : 0;
      const adjustedCredit = net < 0 ? -net : 0;

      const row = document.createElement("tr");
      [account,
        before.debit ? money(before.debit) : "\u2014",
        before.credit ? money(before.credit) : "\u2014",
        changes.debit ? money(changes.debit) : "\u2014",
        changes.credit ? money(changes.credit) : "\u2014",
        adjustedDebit ? money(adjustedDebit) : "\u2014",
        adjustedCredit ? money(adjustedCredit) : "\u2014"
      ].forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      adjustmentTableLines.append(row);
    });

    const hasAdjustments = adjustments.length > 0;
    adjustmentTable.hidden = !hasAdjustments && Object.keys(unadjusted).length === 0;
    adjustmentTableEmpty.hidden = hasAdjustments || Object.keys(unadjusted).length > 0;
    clearAdjustments.hidden = !hasAdjustments;
  }

  function renderTrialBalance() {
    const balances = {};

    postedTransactions.forEach(function (transaction) {
      transaction.lines.forEach(function (line) {
        const account = line[0].trim();
        if (!balances[account]) {
          balances[account] = { debit: 0, credit: 0 };
        }
        balances[account].debit += Number(line[1]) || 0;
        balances[account].credit += Number(line[2]) || 0;
      });
    });

    const balancesByGroup = {};
    accountGroupOrder.forEach(function (group) {
      balancesByGroup[group] = [];
    });
    trialBalanceLines.replaceChildren();
    let totalDebits = 0;
    let totalCredits = 0;

    Object.keys(balances).sort(function (a, b) {
      return a.localeCompare(b);
    }).forEach(function (account) {
      const balance = balances[account];
      totalDebits += balance.debit;
      totalCredits += balance.credit;

      const row = document.createElement("tr");
      const accountCell = document.createElement("td");
      const debitCell = document.createElement("td");
      const creditCell = document.createElement("td");
      accountCell.textContent = account;
      debitCell.textContent = balance.debit ? money(balance.debit) : "\u2014";
      creditCell.textContent = balance.credit ? money(balance.credit) : "\u2014";
      row.append(accountCell, debitCell, creditCell);
      const group = accountGroup(account);
      balancesByGroup[group].push(row);
    });

    accountGroupOrder.forEach(function (group) {
      if (balancesByGroup[group].length === 0) return;
      const heading = document.createElement("tr");
      heading.className = "account-group-heading";
      const headingCell = document.createElement("th");
      headingCell.colSpan = 3;
      headingCell.textContent = group;
      heading.append(headingCell);
      trialBalanceLines.append(heading);
      balancesByGroup[group].forEach(function (row) {
        trialBalanceLines.append(row);
      });
    });

    const hasEntries = postedTransactions.length > 0;
    trialBalanceTable.hidden = !hasEntries;
    trialBalanceEmpty.hidden = hasEntries;
    trialDebitTotal.textContent = money(totalDebits);
    trialCreditTotal.textContent = money(totalCredits);

    const difference = totalDebits - totalCredits;
    const isBalanced = hasEntries && Math.abs(difference) < 0.005;
    trialBalanceStatus.textContent = isBalanced
      ? "Balanced \u2713"
      : hasEntries
        ? "Out of balance: " + money(Math.abs(difference))
        : "";
    trialBalanceStatus.classList.toggle("unbalanced", hasEntries && !isBalanced);
  }

  function renderAdjustedTrialBalance() {
    const balances = {};

    function addLines(lines) {
      lines.forEach(function (line) {
        const account = line[0].trim();
        if (!balances[account]) balances[account] = { debit: 0, credit: 0 };
        balances[account].debit += Number(line[1]) || 0;
        balances[account].credit += Number(line[2]) || 0;
      });
    }

    postedTransactions.forEach(function (transaction) {
      addLines(transaction.lines);
    });
    adjustments.forEach(function (adjustment) {
      addLines(adjustment.lines);
    });

    const balancesByGroup = {};
    accountGroupOrder.forEach(function (group) {
      balancesByGroup[group] = [];
    });
    adjustedTrialBalanceLines.replaceChildren();

    let totalDebits = 0;
    let totalCredits = 0;
    Object.keys(balances).forEach(function (account) {
      const net = Math.round((balances[account].debit - balances[account].credit) * 100) / 100;
      const debit = Math.max(net, 0);
      const credit = Math.max(-net, 0);
      totalDebits += debit;
      totalCredits += credit;

      const row = document.createElement("tr");
      const accountCell = document.createElement("td");
      const debitCell = document.createElement("td");
      const creditCell = document.createElement("td");
      accountCell.textContent = account;
      debitCell.textContent = debit ? money(debit) : "\u2014";
      creditCell.textContent = credit ? money(credit) : "\u2014";
      row.append(accountCell, debitCell, creditCell);
      balancesByGroup[accountGroup(account)].push(row);
    });

    accountGroupOrder.forEach(function (group) {
      if (balancesByGroup[group].length === 0) return;
      const heading = document.createElement("tr");
      heading.className = "account-group-heading";
      const headingCell = document.createElement("th");
      headingCell.colSpan = 3;
      headingCell.textContent = group;
      heading.append(headingCell);
      adjustedTrialBalanceLines.append(heading);
      balancesByGroup[group].forEach(function (row) {
        adjustedTrialBalanceLines.append(row);
      });
    });

    const hasEntries = postedTransactions.length > 0 || adjustments.length > 0;
    adjustedTrialBalanceTable.hidden = !hasEntries;
    adjustedTrialBalanceEmpty.hidden = hasEntries;
    adjustedTrialDebitTotal.textContent = money(totalDebits);
    adjustedTrialCreditTotal.textContent = money(totalCredits);

    const difference = totalDebits - totalCredits;
    const isBalanced = hasEntries && Math.abs(difference) < 0.005;
    adjustedTrialBalanceStatus.textContent = isBalanced
      ? "Balanced \u2713"
      : hasEntries
        ? "Out of balance: " + money(Math.abs(difference))
        : "";
    adjustedTrialBalanceStatus.classList.toggle("unbalanced", hasEntries && !isBalanced);
  }

  function getStatementPeriodStart(endDate, periodType) {
    const parts = endDate.split("-").map(Number);
    const endYear = parts[0];
    const endMonth = parts[1];
    let startYear = endYear;
    let startMonth;

    if (periodType === "month") {
      startMonth = endMonth;
    } else if (periodType === "quarter") {
      startMonth = ((endMonth + 9) % 12) + 1;
      if (startMonth > endMonth) startYear -= 1;
    } else {
      startMonth = endMonth === 12 ? 1 : endMonth + 1;
      if (endMonth !== 12) startYear -= 1;
    }

    return startYear + "-" + String(startMonth).padStart(2, "0") + "-01";
  }

  function inventoryPeriodKey(periodType, periodStart, periodEnd) {
    return periodType + "|" + periodStart + "|" + periodEnd;
  }

  function getPreviousInventoryClosure(periodStart, periodType) {
    return Object.keys(inventoryFifoClosures).map(function (key) {
      return inventoryFifoClosures[key];
    }).filter(function (closure) {
      return closure.periodType === periodType && closure.periodEnd < periodStart;
    }).sort(function (a, b) {
      return b.periodEnd.localeCompare(a.periodEnd);
    })[0] || null;
  }

  function getInventoryCloseContext(periodStart, periodEnd, periodType) {
    const key = inventoryPeriodKey(periodType, periodStart, periodEnd);
    const previousClosure = getPreviousInventoryClosure(periodStart, periodType);
    const unclosedHistory = postedTransactions.some(function (transaction) {
      if (!transaction.inventoryEvent || transaction.date >= periodStart) return false;
      return !previousClosure || transaction.date > previousClosure.periodEnd;
    });
    const periodEvents = postedTransactions.filter(function (transaction) {
      return transaction.inventoryEvent && transaction.date >= periodStart && transaction.date <= periodEnd;
    });
    const items = {};

    periodEvents.forEach(function (transaction) {
      const event = transaction.inventoryEvent;
      const itemKey = event.item.trim().toLowerCase();
      if (!items[itemKey]) items[itemKey] = { key: itemKey, name: event.item.trim(), events: [] };
      items[itemKey].events.push({
        type: event.type,
        quantity: Number(event.quantity),
        totalCost: Number(event.totalCost) || 0,
        date: transaction.date,
        id: transaction.id
      });
    });

    if (previousClosure) {
      Object.keys(previousClosure.items).forEach(function (itemKey) {
        const previousItem = previousClosure.items[itemKey];
        if (!items[itemKey] && previousItem.endingLayers.some(function (layer) {
          return Number(layer.quantity) > 0;
        })) {
          items[itemKey] = { key: itemKey, name: previousItem.name, events: [] };
        }
      });
    }

    const inventoryItems = Object.keys(items).map(function (itemKey) {
      const item = items[itemKey];
      const previousItem = previousClosure && previousClosure.items[itemKey];
      const openingLayers = previousItem ? previousItem.endingLayers.map(function (layer) {
        return { quantity: Number(layer.quantity), unitCost: Number(layer.unitCost), date: layer.date || "" };
      }) : [];
      const purchaseEvents = item.events.filter(function (event) {
        return event.type === "purchase" || event.type === "opening";
      });
      const purchaseQuantity = purchaseEvents.reduce(function (total, event) {
        return total + event.quantity;
      }, 0);
      const purchaseValue = purchaseEvents.reduce(function (total, event) {
        return total + event.totalCost;
      }, 0);
      const salesQuantity = item.events.filter(function (event) {
        return event.type === "sale";
      }).reduce(function (total, event) {
        return total + event.quantity;
      }, 0);
      const beginningQuantity = openingLayers.reduce(function (total, layer) {
        return total + layer.quantity;
      }, 0);
      const beginningValue = openingLayers.reduce(function (total, layer) {
        return total + layer.quantity * layer.unitCost;
      }, 0);
      return {
        key: item.key,
        name: item.name,
        events: item.events,
        openingLayers: openingLayers,
        beginningQuantity: beginningQuantity,
        beginningValue: beginningValue,
        purchaseQuantity: purchaseQuantity,
        purchaseValue: purchaseValue,
        salesQuantity: salesQuantity,
        expectedEndingQuantity: beginningQuantity + purchaseQuantity - salesQuantity
      };
    });

    return {
      key: key,
      periodType: periodType,
      periodStart: periodStart,
      periodEnd: periodEnd,
      previousClosure: previousClosure,
      inventoryItems: inventoryItems,
      historyError: unclosedHistory
        ? "Close the earlier period containing inventory activity before closing this period."
        : ""
    };
  }

  function calculatePeriodicFifoItem(item, endingQuantity) {
    let unitsOnHand = item.openingLayers.reduce(function (total, layer) {
      return total + layer.quantity;
    }, 0);
    const orderedEvents = item.events.slice().sort(function (a, b) {
      return a.date.localeCompare(b.date) || Number(a.id) - Number(b.id);
    });
    for (const event of orderedEvents) {
      if (event.type === "sale") {
        unitsOnHand -= event.quantity;
        if (unitsOnHand < -0.000001) {
          return { error: "Recorded sales exceed available units for " + item.name + " on " + event.date + ". Review the transaction order and quantities." };
        }
      } else {
        unitsOnHand += event.quantity;
      }
    }

    const availableLayers = item.openingLayers.slice();
    item.events.filter(function (event) {
      return event.type === "purchase" || event.type === "opening";
    }).sort(function (a, b) {
      return a.date.localeCompare(b.date) || Number(a.id) - Number(b.id);
    }).forEach(function (event) {
      availableLayers.push({
        quantity: event.quantity,
        unitCost: event.totalCost / event.quantity,
        date: event.date
      });
    });

    const availableQuantity = availableLayers.reduce(function (total, layer) {
      return total + layer.quantity;
    }, 0);
    if (item.salesQuantity > availableQuantity + 0.000001) {
      return { error: "Recorded sales exceed available units for " + item.name + ". Review the purchases and quantities." };
    }
    const expectedEndingQuantity = availableQuantity - item.salesQuantity;
    if (endingQuantity > expectedEndingQuantity + 0.000001) {
      return { error: "The physical ending quantity exceeds the amount expected after recorded sales for " + item.name + ". Record missing purchases or correct the sale quantities." };
    }

    let unitsToRetain = endingQuantity;
    const endingLayers = [];
    for (let index = availableLayers.length - 1; index >= 0 && unitsToRetain > 0.000001; index -= 1) {
      const layer = availableLayers[index];
      const retainedQuantity = Math.min(layer.quantity, unitsToRetain);
      if (retainedQuantity > 0) {
        endingLayers.unshift({
          quantity: retainedQuantity,
          unitCost: layer.unitCost,
          date: layer.date
        });
        unitsToRetain -= retainedQuantity;
      }
    }

    const availableValue = availableLayers.reduce(function (total, layer) {
      return total + layer.quantity * layer.unitCost;
    }, 0);
    const endingValue = endingLayers.reduce(function (total, layer) {
      return total + layer.quantity * layer.unitCost;
    }, 0);
    return {
      endingLayers: endingLayers,
      endingValue: Math.round(endingValue * 100) / 100,
      cogs: Math.round((availableValue - endingValue) * 100) / 100
    };
  }

  function renderInventoryFifoControls(periodStart, periodEnd, periodType) {
    inventoryPeriodicLines.replaceChildren();
    inventoryPeriodicStatus.textContent = "";
    if (!periodStart || !periodEnd) {
      inventoryPeriodicControls.hidden = true;
      return;
    }

    const context = getInventoryCloseContext(periodStart, periodEnd, periodType);
    if (context.inventoryItems.length === 0) {
      inventoryPeriodicControls.hidden = true;
      return;
    }
    inventoryPeriodicControls.hidden = false;
    postInventoryFifo.disabled = Boolean(context.historyError);
    inventoryPeriodicStatus.textContent = context.historyError;

    const periodCounts = inventoryPeriodCounts[context.key] || {};
    context.inventoryItems.forEach(function (item) {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      nameCell.textContent = item.name;
      row.append(nameCell);

      [
        item.beginningQuantity.toLocaleString("en-US", { maximumFractionDigits: 2 }),
        money(item.beginningValue),
        item.purchaseQuantity.toLocaleString("en-US", { maximumFractionDigits: 2 }),
        money(item.purchaseValue),
        item.salesQuantity.toLocaleString("en-US", { maximumFractionDigits: 2 }),
        item.expectedEndingQuantity.toLocaleString("en-US", { maximumFractionDigits: 2 })
      ].forEach(function (amount) {
        const cell = document.createElement("td");
        cell.textContent = amount;
        row.append(cell);
      });

      const endingCell = document.createElement("td");
      const endingQuantityInput = document.createElement("input");
      endingQuantityInput.type = "number";
      endingQuantityInput.min = "0";
      endingQuantityInput.step = "0.01";
      endingQuantityInput.inputMode = "decimal";
      endingQuantityInput.value = periodCounts[item.key] || "";
      endingQuantityInput.setAttribute("aria-label", "Physical ending quantity for " + item.name);
      endingQuantityInput.dataset.itemKey = item.key;
      endingQuantityInput.addEventListener("input", function () {
        if (!inventoryPeriodCounts[context.key]) inventoryPeriodCounts[context.key] = {};
        inventoryPeriodCounts[context.key][item.key] = endingQuantityInput.value;
        storage.set("inventoryPeriodCounts", inventoryPeriodCounts);
      });
      endingCell.append(endingQuantityInput);
      row.append(endingCell);
      inventoryPeriodicLines.append(row);
    });
  }

  function postPeriodicFifoAdjustment() {
    const periodEnd = statementEndDate.value;
    if (!periodEnd) {
      inventoryPeriodicStatus.textContent = "Choose a period end date before calculating FIFO.";
      return;
    }
    const periodType = statementPeriod.value;
    const periodStart = getStatementPeriodStart(periodEnd, periodType);
    const context = getInventoryCloseContext(periodStart, periodEnd, periodType);
    if (context.historyError) {
      inventoryPeriodicStatus.textContent = context.historyError;
      return;
    }

    const endingCounts = {};
    inventoryPeriodicLines.querySelectorAll("input[data-item-key]").forEach(function (input) {
      endingCounts[input.dataset.itemKey] = input.value;
    });

    const closingItems = {};
    const adjustmentLines = [];
    let totalCogs = 0;
    for (const item of context.inventoryItems) {
      const endingValue = endingCounts[item.key];
      const endingQuantity = Number(endingValue);
      if (endingValue === "" || !Number.isFinite(endingQuantity) || endingQuantity < 0) {
        inventoryPeriodicStatus.textContent = "Enter a physical ending quantity for " + item.name + ".";
        return;
      }

      const fifoResult = calculatePeriodicFifoItem(item, endingQuantity);
      if (fifoResult.error) {
        inventoryPeriodicStatus.textContent = fifoResult.error;
        return;
      }
      if (fifoResult.cogs > 0) {
        adjustmentLines.push(["Cost of Goods Sold (COGS)", fifoResult.cogs, 0]);
        adjustmentLines.push(["Inventory", 0, fifoResult.cogs]);
        totalCogs += fifoResult.cogs;
      }

      closingItems[item.key] = {
        name: item.name,
        endingQuantity: endingQuantity,
        endingValue: fifoResult.endingValue,
        endingLayers: fifoResult.endingLayers
      };
    }

    const adjustmentId = "periodic-fifo-" + context.key;
    adjustments = adjustments.filter(function (adjustment) {
      return adjustment.id !== adjustmentId;
    });
    if (adjustmentLines.length > 0) {
      adjustments.push({
        id: adjustmentId,
        description: "Periodic FIFO COGS adjustment for " + periodType + " ended " + periodEnd,
        date: periodEnd,
        lines: adjustmentLines
      });
    }
    inventoryFifoClosures[context.key] = {
      periodType: periodType,
      periodStart: periodStart,
      periodEnd: periodEnd,
      items: closingItems
    };
    storage.set("adjustments", adjustments);
    storage.set("inventoryFifoClosures", inventoryFifoClosures);
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
    inventoryPeriodicStatus.textContent = adjustmentLines.length > 0
      ? "Periodic FIFO COGS adjustment of " + money(totalCogs) + " calculated and posted."
      : "FIFO count saved; no Cost of Goods Sold adjustment was needed.";
  }

  function formatStatementDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function renderFinancialStatement() {
    financialStatementOutput.replaceChildren();
    statementPostAction.hidden = true;
    statementPostStatus.textContent = "";

    const statementNames = {
      income: "Income statement",
      balance: "Balance sheet",
      "cash-flow": "Cash flow statement"
    };
    const title = document.createElement("h2");
    title.textContent = statementNames[statementType.value];
    const periodNote = document.createElement("p");
    periodNote.className = "muted";
    if (!statementEndDate.value) {
      renderInventoryFifoControls(null, null, null);
      periodNote.textContent = "Choose a period end date to prepare this statement.";
      financialStatementOutput.append(title, periodNote);
      return;
    }

    const periodEnd = statementEndDate.value;
    const periodStart = getStatementPeriodStart(periodEnd, statementPeriod.value);
    renderInventoryFifoControls(periodStart, periodEnd, statementPeriod.value);
    const isBalanceSheet = statementType.value === "balance";
    periodNote.textContent = isBalanceSheet
      ? "As of " + formatStatementDate(periodEnd) + "."
      : "For the fiscal " + statementPeriod.value + " ended " + formatStatementDate(periodEnd)
        + " (" + formatStatementDate(periodStart) + " to " + formatStatementDate(periodEnd) + ").";

    const statementTransactions = postedTransactions.filter(function (transaction) {
      return transaction.date <= periodEnd && (isBalanceSheet || transaction.date >= periodStart);
    });
    const statementAdjustments = adjustments.filter(function (adjustment) {
      return adjustment.date <= periodEnd && (isBalanceSheet || adjustment.date >= periodStart);
    });
    const balances = {};
    function addLines(lines) {
      lines.forEach(function (line) {
        const account = line[0].trim();
        if (!balances[account]) balances[account] = { debit: 0, credit: 0 };
        balances[account].debit += Number(line[1]) || 0;
        balances[account].credit += Number(line[2]) || 0;
      });
    }
    statementTransactions.forEach(function (transaction) { addLines(transaction.lines); });
    statementAdjustments.forEach(function (adjustment) { addLines(adjustment.lines); });

    financialStatementOutput.append(title, periodNote);

    const hasEntries = statementTransactions.length > 0 || statementAdjustments.length > 0;
    if (!hasEntries) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No entries are recorded for the selected period.";
      financialStatementOutput.append(empty);
      return;
    }

    const table = document.createElement("table");
    table.className = "statement-table";
    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const body = document.createElement("tbody");

    function addHeader(columns) {
      columns.forEach(function (column) {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = column;
        headerRow.append(cell);
      });
      head.append(headerRow);
      table.append(head, body);
    }

    function addGroupHeading(label, columnCount) {
      const row = document.createElement("tr");
      row.className = "account-group-heading";
      const cell = document.createElement("th");
      cell.colSpan = columnCount;
      cell.textContent = label;
      row.append(cell);
      body.append(row);
    }

    function addAmountRow(label, amount, className) {
      const row = document.createElement("tr");
      if (className) row.className = className;
      const account = document.createElement("td");
      const value = document.createElement("td");
      account.textContent = label;
      value.textContent = money(amount);
      row.append(account, value);
      body.append(row);
    }

    function addActivityRow(activity, accountName, amount, className) {
      const row = document.createElement("tr");
      if (className) row.className = className;
      const activityCell = document.createElement("td");
      const accountCell = document.createElement("td");
      const amountCell = document.createElement("td");
      activityCell.textContent = activity;
      accountCell.textContent = accountName;
      amountCell.textContent = money(amount);
      row.append(activityCell, accountCell, amountCell);
      body.append(row);
    }

    function appendAccounts(group, getAmount, matchesAccount, heading, showEmpty) {
      const accounts = Object.keys(balances).filter(function (account) {
        return accountGroup(account) === group && (!matchesAccount || matchesAccount(account));
      }).sort(function (a, b) { return a.localeCompare(b); });
      if (accounts.length === 0) {
        if (showEmpty) {
          addGroupHeading(heading || group, 2);
          addAmountRow("No accounts", 0);
        }
        return 0;
      }
      addGroupHeading(heading || group, 2);
      return accounts.reduce(function (total, account) {
        const amount = getAmount(balances[account]);
        addAmountRow(account, amount);
        return total + amount;
      }, 0);
    }

    let netIncome = 0;
    const hasUnclassified = Object.keys(balances).some(function (account) {
      return accountGroup(account) === "Other / Unclassified";
    });

    if (statementType.value === "income") {
      addHeader(["Account", "Amount"]);
      const revenue = appendAccounts("Revenue", function (balance) {
        return balance.credit - balance.debit;
      });
      const expenses = appendAccounts("Expenses", function (balance) {
        return balance.debit - balance.credit;
      });
      netIncome = revenue - expenses;
      addAmountRow("Total revenue", revenue, "statement-total");
      addAmountRow("Total expenses", expenses, "statement-total");
      addAmountRow("Net income", netIncome, "statement-grand-total");
    } else if (statementType.value === "balance") {
      addHeader(["Account", "Amount"]);
      const assetAmount = function (balance) {
        return balance.debit - balance.credit;
      };
      const currentAssets = appendAccounts("Assets", assetAmount, function (account) {
        return balanceSheetClassification(account) === "Current Assets";
      }, "Current assets", true);
      addAmountRow("Total current assets", currentAssets, "statement-total");
      const nonCurrentAssets = appendAccounts("Assets", assetAmount, function (account) {
        return balanceSheetClassification(account) === "Non-current Assets";
      }, "Non-current assets", true);
      addAmountRow("Total non-current assets", nonCurrentAssets, "statement-total");
      const assets = currentAssets + nonCurrentAssets;
      addAmountRow("Total assets", assets, "statement-total");
      const liabilityAmount = function (balance) {
        return balance.credit - balance.debit;
      };
      const currentLiabilities = appendAccounts("Liabilities", liabilityAmount, function (account) {
        return balanceSheetClassification(account) === "Current Liabilities";
      }, "Current liabilities", true);
      addAmountRow("Total current liabilities", currentLiabilities, "statement-total");
      const nonCurrentLiabilities = appendAccounts("Liabilities", liabilityAmount, function (account) {
        return balanceSheetClassification(account) === "Non-current Liabilities";
      }, "Non-current liabilities", true);
      addAmountRow("Total non-current liabilities", nonCurrentLiabilities, "statement-total");
      const liabilities = currentLiabilities + nonCurrentLiabilities;
      addAmountRow("Total liabilities", liabilities, "statement-total");
      const equity = appendAccounts("Equity", function (balance) {
        return balance.credit - balance.debit;
      });
      const revenue = Object.keys(balances).filter(function (account) {
        return accountGroup(account) === "Revenue";
      }).reduce(function (total, account) {
        return total + balances[account].credit - balances[account].debit;
      }, 0);
      const expenses = Object.keys(balances).filter(function (account) {
        return accountGroup(account) === "Expenses";
      }).reduce(function (total, account) {
        return total + balances[account].debit - balances[account].credit;
      }, 0);
      netIncome = revenue - expenses;
      if (Math.abs(netIncome) > 0.005) {
        addAmountRow("Current period net income", netIncome);
      }
      addAmountRow("Total equity", equity + netIncome, "statement-total");
      addAmountRow("Total liabilities and equity", liabilities + equity + netIncome, "statement-grand-total");
    } else {
      addHeader(["Activity", "Account", "Net cash flow"]);
      const flows = {
        "Operating activities": {},
        "Investing activities": {},
        "Financing activities": {}
      };

      function isCashAccount(account) {
        return /cash|checking|savings|bank/.test(account.toLowerCase());
      }

      function cashFlowActivity(account) {
        const name = account.toLowerCase();
        if (isPpeAccount(account) || /fixed asset|long.term asset|accumulated amortization/.test(name)) {
          return "Investing activities";
        }
        if (accountGroup(account) === "Equity" || /loan|notes payable|long.term debt/.test(name)) {
          return "Financing activities";
        }
        return "Operating activities";
      }

      function collectCashFlows(entry) {
        const cashChange = entry.lines.reduce(function (change, line) {
          if (!isCashAccount(line[0])) return change;
          return change + (Number(line[1]) || 0) - (Number(line[2]) || 0);
        }, 0);
        if (Math.abs(cashChange) < 0.005) return;

        const counterparts = {};
        entry.lines.forEach(function (line) {
          if (isCashAccount(line[0])) return;
          const amount = cashChange > 0 ? Number(line[2]) || 0 : Number(line[1]) || 0;
          if (amount <= 0) return;
          const activity = cashFlowActivity(line[0]);
          if (!counterparts[activity]) counterparts[activity] = {};
          counterparts[activity][line[0]] = (counterparts[activity][line[0]] || 0) + amount;
        });

        const totalCounterparts = Object.keys(counterparts).reduce(function (sum, activity) {
          return sum + Object.keys(counterparts[activity]).reduce(function (subtotal, account) {
            return subtotal + counterparts[activity][account];
          }, 0);
        }, 0);
        if (totalCounterparts === 0) {
          flows["Operating activities"]["Other cash activity"] =
            (flows["Operating activities"]["Other cash activity"] || 0) + cashChange;
          return;
        }

        Object.keys(counterparts).forEach(function (activity) {
          Object.keys(counterparts[activity]).forEach(function (account) {
            const amount = cashChange * counterparts[activity][account] / totalCounterparts;
            flows[activity][account] = (flows[activity][account] || 0) + amount;
          });
        });
      }

      statementTransactions.forEach(collectCashFlows);
      statementAdjustments.forEach(collectCashFlows);

      let netCashChange = 0;
      Object.keys(flows).forEach(function (activity) {
        const accounts = Object.keys(flows[activity]).sort(function (a, b) { return a.localeCompare(b); });
        if (accounts.length === 0) return;
        addGroupHeading(activity, 3);
        const subtotal = accounts.reduce(function (total, account) {
          const amount = flows[activity][account];
          addActivityRow("", account, amount);
          return total + amount;
        }, 0);
        addActivityRow("Net " + activity.toLowerCase(), "", subtotal, "statement-total");
        netCashChange += subtotal;
      });
      addActivityRow("Net change in cash", "", netCashChange, "statement-grand-total");
    }

    financialStatementOutput.append(table);
    const note = document.createElement("p");
    note.className = "muted statement-note";
    note.textContent = statementType.value === "cash-flow"
      ? "Cash flows are estimated from recorded cash and bank entries. Opening cash balances are not included."
      : "Accounts are grouped by their names. Other / Unclassified accounts are excluded from statement totals.";
    if (hasUnclassified && statementType.value !== "cash-flow") {
      note.textContent += " Review unclassified accounts in the trial balance.";
    }
    financialStatementOutput.append(note);
    statementPostAction.hidden = false;
  }

  function renderPostedFinancialStatements() {
    postedStatementsList.replaceChildren();
    postedStatementsEmpty.hidden = postedFinancialStatements.length > 0;
    postedFinancialStatements.slice().reverse().forEach(function (statement) {
      const article = document.createElement("article");
      article.className = "card posted-statement";
      const heading = document.createElement("div");
      heading.className = "posted-statement-heading";
      const title = document.createElement("h3");
      title.textContent = statement.title;
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "delete-entry";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", "Remove posted " + statement.title);
      removeButton.addEventListener("click", function () {
        postedFinancialStatements = postedFinancialStatements.filter(function (item) {
          return item.id !== statement.id;
        });
        storage.set("postedFinancialStatements", postedFinancialStatements);
        renderPostedFinancialStatements();
      });
      heading.append(title, removeButton);
      article.append(heading);

      const period = document.createElement("p");
      period.className = "muted";
      period.textContent = statement.period;
      article.append(period);

      const table = document.createElement("table");
      table.className = "statement-table";
      const head = document.createElement("thead");
      const headerRow = document.createElement("tr");
      statement.headers.forEach(function (label) {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.append(cell);
      });
      head.append(headerRow);
      const body = document.createElement("tbody");
      statement.rows.forEach(function (savedRow) {
        const row = document.createElement("tr");
        if (savedRow.isGroupHeading) row.className = "account-group-heading";
        else if (savedRow.className === "statement-total" || savedRow.className === "statement-grand-total") {
          row.className = savedRow.className;
        }
        savedRow.cells.forEach(function (label) {
          const cell = document.createElement(savedRow.isGroupHeading ? "th" : "td");
          cell.textContent = label;
          if (savedRow.isGroupHeading) cell.colSpan = statement.headers.length;
          row.append(cell);
        });
        body.append(row);
      });
      table.append(head, body);
      article.append(table);

      if (statement.note) {
        const note = document.createElement("p");
        note.className = "muted statement-note";
        note.textContent = statement.note;
        article.append(note);
      }
      postedStatementsList.append(article);
    });
  }

  function postCurrentFinancialStatement() {
    const table = financialStatementOutput.querySelector("table");
    const title = financialStatementOutput.querySelector("h2");
    const period = financialStatementOutput.querySelector("p.muted");
    if (!table || !title || !period) {
      statementPostStatus.textContent = "Prepare a financial statement before posting it.";
      return;
    }

    const headers = Array.prototype.map.call(table.querySelectorAll("thead th"), function (cell) {
      return cell.textContent;
    });
    const rows = Array.prototype.map.call(table.querySelectorAll("tbody tr"), function (row) {
      return {
        isGroupHeading: row.classList.contains("account-group-heading"),
        className: row.classList.contains("statement-grand-total")
          ? "statement-grand-total"
          : row.classList.contains("statement-total")
            ? "statement-total"
            : "",
        cells: Array.prototype.map.call(row.cells, function (cell) {
          return cell.textContent;
        })
      };
    });
    postedFinancialStatements.push({
      id: Date.now(),
      title: title.textContent,
      period: period.textContent,
      headers: headers,
      rows: rows,
      note: financialStatementOutput.querySelector(".statement-note").textContent,
      postedAt: new Date().toISOString()
    });
    storage.set("postedFinancialStatements", postedFinancialStatements);
    renderPostedFinancialStatements();
    statementPostStatus.textContent = "Statement posted below and saved in this browser.";
  }

  function getClosingEntryLines() {
    const balances = getAccountBalances();
    const lines = [];
    let closingDebits = 0;
    let closingCredits = 0;

    Object.keys(balances).forEach(function (account) {
      const group = accountGroup(account);
      if (group !== "Revenue" && group !== "Expenses") return;

      const netDebit = Math.round((balances[account].debit - balances[account].credit) * 100) / 100;
      if (Math.abs(netDebit) < 0.005) return;

      const debit = netDebit < 0 ? -netDebit : 0;
      const credit = netDebit > 0 ? netDebit : 0;
      lines.push([account, debit, credit]);
      closingDebits += debit;
      closingCredits += credit;
    });

    const retainedEarnings = Object.keys(balances).find(function (account) {
      return /^retained earnings$/i.test(account);
    }) || "Retained Earnings";
    const retainedEarningsChange = Math.round((closingDebits - closingCredits) * 100) / 100;
    if (retainedEarningsChange > 0.005) {
      lines.push([retainedEarnings, 0, retainedEarningsChange]);
    } else if (retainedEarningsChange < -0.005) {
      lines.push([retainedEarnings, -retainedEarningsChange, 0]);
    }

    return lines;
  }

  function renderClosingBooks() {
    const balances = getAccountBalances();
    const permanentGroups = {
      Assets: [],
      Liabilities: [],
      Equity: []
    };

    Object.keys(balances).forEach(function (account) {
      const group = accountGroup(account);
      if (!permanentGroups[group]) return;

      const netDebit = balances[account].debit - balances[account].credit;
      const balance = group === "Assets" ? netDebit : -netDebit;
      if (Math.abs(balance) < 0.005) return;
      permanentGroups[group].push({ account: account, balance: balance });
    });

    permanentAccountLines.replaceChildren();
    let hasPermanentBalances = false;
    Object.keys(permanentGroups).forEach(function (group) {
      const accounts = permanentGroups[group].sort(function (a, b) {
        return a.account.localeCompare(b.account);
      });
      if (accounts.length === 0) return;
      hasPermanentBalances = true;

      const heading = document.createElement("tr");
      heading.className = "account-group-heading";
      const headingCell = document.createElement("th");
      headingCell.colSpan = 2;
      headingCell.textContent = group;
      heading.append(headingCell);
      permanentAccountLines.append(heading);

      const total = accounts.reduce(function (sum, account) {
        const row = document.createElement("tr");
        const name = document.createElement("td");
        const amount = document.createElement("td");
        name.textContent = account.account;
        amount.textContent = money(account.balance);
        row.append(name, amount);
        permanentAccountLines.append(row);
        return sum + account.balance;
      }, 0);

      const totalRow = document.createElement("tr");
      totalRow.className = "statement-total";
      const totalLabel = document.createElement("td");
      const totalAmount = document.createElement("td");
      totalLabel.textContent = "Total " + group.toLowerCase();
      totalAmount.textContent = money(total);
      totalRow.append(totalLabel, totalAmount);
      permanentAccountLines.append(totalRow);
    });

    const closingLines = getClosingEntryLines();
    closeBooksButton.disabled = closingLines.length === 0;
    closeBooksStatus.textContent = closingLines.length > 0
      ? "Ready to close temporary account balances."
      : postedTransactions.length > 0 || adjustments.length > 0
        ? "No temporary account balances are currently available to close."
        : "Record journal entries or adjustments before closing the books.";

    permanentAccountsTable.hidden = !hasPermanentBalances;
    permanentAccountsEmpty.hidden = hasPermanentBalances;
  }

  closeBooksButton.addEventListener("click", function () {
    const closingLines = getClosingEntryLines();
    if (closingLines.length === 0) {
      renderClosingBooks();
      return;
    }
    if (!window.confirm("Post closing entries to zero revenue and expense accounts and transfer the net result to Retained Earnings?")) {
      return;
    }

    postedTransactions.push({
      id: Date.now(),
      description: "Closing entries — transfer net income or loss to retained earnings",
      date: todayForInput(),
      lines: closingLines
    });
    storage.set("salesJournalTransactions", postedTransactions);
    renderPostedTransactions();
    closeBooksStatus.textContent = "Closing entry posted. Revenue and expense accounts are zeroed for the next period.";
  });

  adjustmentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!adjustmentForm.checkValidity()) {
      adjustmentForm.reportValidity();
      return;
    }

    const result = analyzeAdjustmentText(adjustmentText.value.trim());
    if (result.error) {
      adjustmentPreview.hidden = true;
      adjustmentStatus.textContent = result.error;
      return;
    }

    analyzedAdjustment = result;
    adjustmentStatus.textContent = "Adjustment analyzed";
    adjustmentPreview.hidden = false;
    adjustmentTitle.textContent = result.description;
    adjustmentExplanation.textContent = result.explanation;
    adjustmentLines.replaceChildren();

    [
      [result.debit, result.amount, 0],
      [result.credit, 0, result.amount]
    ].forEach(function (line) {
      const row = document.createElement("tr");
      const account = document.createElement("td");
      const debit = document.createElement("td");
      const credit = document.createElement("td");
      account.textContent = line[0];
      debit.textContent = line[1] ? money(line[1]) : "\u2014";
      credit.textContent = line[2] ? money(line[2]) : "\u2014";
      row.append(account, debit, credit);
      adjustmentLines.append(row);
    });
  });

  adjustmentForm.addEventListener("reset", function () {
    window.requestAnimationFrame(function () {
      analyzedAdjustment = null;
      adjustmentPreview.hidden = true;
      adjustmentStatus.textContent = "";
    });
  });

  addAdjustment.addEventListener("click", function () {
    if (!analyzedAdjustment) return;

    adjustments.push({
      id: Date.now(),
      description: analyzedAdjustment.description,
      date: adjustmentDate.value,
      lines: [
        [analyzedAdjustment.debit, analyzedAdjustment.amount, 0],
        [analyzedAdjustment.credit, 0, analyzedAdjustment.amount]
      ]
    });
    storage.set("adjustments", adjustments);
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
    adjustmentStatus.textContent = "Adjustment added to the worksheet.";
  });

  clearAdjustments.addEventListener("click", function () {
    adjustments = [];
    inventoryFifoClosures = {};
    storage.set("adjustments", adjustments);
    storage.set("inventoryFifoClosures", inventoryFifoClosures);
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
  });

  projectNameInput.value = projectName;
  projectNameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!projectNameForm.checkValidity()) {
      projectNameForm.reportValidity();
      return;
    }
    if (!demoSubscriptionActive) {
      projectStatus.textContent = "Start the demo subscription before saving a project.";
      return;
    }

    projectName = projectNameInput.value.trim();
    if (!projectName) {
      projectStatus.textContent = "Enter a project or business name.";
      projectNameInput.focus();
      return;
    }
    storage.set("ledgerliftProjectName", projectName);
    projectStatus.textContent = "Project saved. Add accounts to build your chart of accounts.";
    renderProjectAccounts();
  });

  projectAccountForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!projectAccountForm.checkValidity()) {
      projectAccountForm.reportValidity();
      return;
    }
    if (!projectName) {
      projectAccountStatus.textContent = "Save your project name before adding accounts.";
      return;
    }

    const name = projectAccountNameInput.value.trim();
    if (!name) {
      projectAccountStatus.textContent = "Enter an account name.";
      projectAccountNameInput.focus();
      return;
    }
    if (findProjectAccount(name)) {
      projectAccountStatus.textContent = "That account is already in your chart.";
      return;
    }

    projectAccounts.push({
      name: name,
      type: projectAccountTypeInput.value
    });
    storage.set("ledgerliftProjectAccounts", projectAccounts);
    projectAccountForm.reset();
    projectAccountStatus.textContent = name + " added to your chart of accounts.";
    renderProjectAccounts();
    renderAccountOptions();
    renderPostedTransactions();
  });

  salesForm.addEventListener("input", updateSalesEntry);
  statementType.addEventListener("change", renderFinancialStatement);
  statementPeriod.addEventListener("change", renderFinancialStatement);
  statementEndDate.addEventListener("change", renderFinancialStatement);
  postInventoryFifo.addEventListener("click", postPeriodicFifoAdjustment);
  postFinancialStatement.addEventListener("click", postCurrentFinancialStatement);
  startDemoSubscription.addEventListener("click", function () {
    demoSubscriptionActive = true;
    storage.set("ledgerliftDemoSubscriptionActive", demoSubscriptionActive);
    renderDemoSubscription();
  });
  cancelDemoSubscription.addEventListener("click", function () {
    demoSubscriptionActive = false;
    storage.set("ledgerliftDemoSubscriptionActive", demoSubscriptionActive);
    renderDemoSubscription();
    demoSubscriptionStatus.textContent = "Demo subscription canceled. No real payment was made.";
  });
  analyzerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!analyzerForm.checkValidity()) {
      analyzerForm.reportValidity();
      return;
    }
    renderAnalyzedTransaction();
  });
  analyzerForm.addEventListener("reset", function () {
    window.requestAnimationFrame(function () {
      analyzedTransaction = null;
      analysisPreview.hidden = true;
      analyzerStatus.textContent = "";
    });
  });
  useAnalyzedEntry.addEventListener("click", function () {
    if (!analyzedTransaction) return;

    const transaction = {
      id: Date.now(),
      description: analyzedTransaction.description,
      date: todayForInput(),
      inventoryEvent: analyzedTransaction.inventoryEvent,
      lines: analyzedTransaction.lines || [
        [analyzedTransaction.debit, analyzedTransaction.amount, 0],
        [analyzedTransaction.credit, 0, analyzedTransaction.amount]
      ]
    };

    postedTransactions.push(transaction);
    storage.set("salesJournalTransactions", postedTransactions);
    if (transaction.inventoryEvent) invalidateInventoryClosuresFromDate(transaction.date);
    renderPostedTransactions();
    analyzerStatus.textContent = "Journal entry posted to the general ledger.";
    window.location.hash = "#general-ledger";
  });
  salesForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!salesForm.checkValidity()) {
      salesForm.reportValidity();
      return;
    }

    const draft = getDraftEntry();
    if (draft.hasInvalidLine || draft.debits <= 0 || Math.abs(draft.debits - draft.credits) >= 0.005) {
      formStatus.textContent = "Enter at least one debit and one credit, with each line using only one side and equal totals.";
      return;
    }

    const transaction = {
      id: Date.now(),
      description: descriptionInput.value.trim(),
      date: salesDate.value,
      lines: createEntry()
    };
    postedTransactions.push(transaction);
    storage.set("salesJournalTransactions", postedTransactions);
    renderPostedTransactions();
    salesForm.reset();
    window.requestAnimationFrame(function () {
      formStatus.textContent = "Journal entry added \u2713";
    });
  });
  salesForm.addEventListener("reset", function () {
    window.requestAnimationFrame(function () {
      descriptionInput.value = "";
      journalInputLines.replaceChildren();
      addJournalEntryLine();
      addJournalEntryLine();
      salesDate.value = "";
      formStatus.textContent = "";
      updateSalesEntry();
    });
  });
  clearJournal.addEventListener("click", function () {
    postedTransactions = [];
    inventoryFifoClosures = {};
    inventoryPeriodCounts = {};
    adjustments = adjustments.filter(function (adjustment) {
      return String(adjustment.id).indexOf("periodic-fifo-") !== 0;
    });
    storage.set("salesJournalTransactions", postedTransactions);
    storage.set("inventoryFifoClosures", inventoryFifoClosures);
    storage.set("inventoryPeriodCounts", inventoryPeriodCounts);
    storage.set("adjustments", adjustments);
    renderPostedTransactions();
    renderAdjustmentWorksheet();
    renderTrialBalance();
    renderAdjustedTrialBalance();
    renderFinancialStatement();
    renderClosingBooks();
  });
  addJournalLine.addEventListener("click", addJournalEntryLine);
  addJournalEntryLine();
  addJournalEntryLine();
  salesDate.value = "";
  statementEndDate.value = todayForInput();
  renderPostedFinancialStatements();
  renderDemoSubscription();
  renderAccountOptions();
  renderProjectAccounts();
  renderPostedTransactions();
  renderAdjustmentWorksheet();
  updateSalesEntry();
  renderFinancialStatement();

  // ----------------------------------------------------------
  // 6. Start up.
  // ----------------------------------------------------------
  renderListings();
  showView();
})();
