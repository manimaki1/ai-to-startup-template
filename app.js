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

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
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

    document.querySelectorAll("nav a").forEach(function (link) {
      const navView = current === "daily-sales" || current === "trial-balance" || current === "transaction-analyzer" || current === "general-ledger" || current === "adjustment-worksheet"
        ? "explore"
        : current;
      if (link.getAttribute("href") === "#" + navView) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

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

  if (storage.get("ledgerDataVersion", 0) < 2) {
    savedIds = [];
    storage.set("savedIds", []);
    storage.set("salesJournalTransactions", []);
    storage.set("adjustments", []);
    storage.set("ledgerDataVersion", 2);
  }
  let postedTransactions = storage.get("salesJournalTransactions", []);
  let adjustments = storage.get("adjustments", []);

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

  function accountGroup(account) {
    const name = account.toLowerCase();
    if (/accumulated depreciation|allowance for doubtful|accounts receivable|receivable|cash|checking|bank|inventory|prepaid|equipment|vehicle|building|land|furniture|supplies$|^supplies$/.test(name)) {
      return "Assets";
    }
    if (/payable|loan|unearned revenue|accrued liabilit|liabilit/.test(name)) {
      return "Liabilities";
    }
    if (/equity|capital|retained earnings|common stock|owner|drawings|dividend/.test(name)) {
      return "Equity";
    }
    if (/revenue|income|sales|fees earned/.test(name)) {
      return "Revenue";
    }
    if (/expense|depreciation|bad debt|cost of goods sold|utilities|rent|wages|salary|insurance/.test(name)) {
      return "Expenses";
    }
    return "Other / Unclassified";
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

  function analyzeAdjustmentText(text) {
    const lower = text.toLowerCase();
    const amount = extractAmount(text);
    if (!amount || amount <= 0) {
      return { error: "Include a positive dollar amount, such as $350 or 350 dollars." };
    }

    let debit = "Adjustment expense";
    let credit = "Accumulated depreciation";
    let explanation = "This adjustment recognizes depreciation expense and increases accumulated depreciation.";

    if (/prepaid|insurance|rent|supplies/.test(lower) && /used|expired|consumed|expense|month|period/.test(lower)) {
      debit = "Prepaid expense";
      credit = "Prepaid expense";
      if (/supplies/.test(lower)) {
        debit = "Supplies expense";
        credit = "Supplies";
        explanation = "Consumed supplies become an expense and reduce the supplies asset.";
      } else if (/insurance/.test(lower)) {
        debit = "Insurance expense";
        credit = "Prepaid insurance";
        explanation = "The expired portion of prepaid insurance becomes insurance expense.";
      } else {
        debit = "Rent expense";
        credit = "Prepaid rent";
        explanation = "The expired portion of prepaid rent becomes rent expense.";
      }
    } else if (/accrued|owed|payable|earned.*employee|wage|salary/.test(lower)) {
      debit = /wage|salary|employee/.test(lower) ? "Wages expense" : "Accrued expense";
      credit = /wage|salary|employee/.test(lower) ? "Wages payable" : "Accrued liabilities";
      explanation = "The expense has been incurred but is not yet paid, so a liability is recorded.";
    } else if (/unearned|deferred|advance|prepayment/.test(lower)) {
      debit = "Unearned revenue";
      credit = "Sales revenue";
      explanation = "Earned unearned revenue reduces the liability and recognizes revenue.";
    } else if (/receivable|accrued revenue|earned.*not|service.*not paid/.test(lower)) {
      debit = "Accounts receivable";
      credit = "Sales revenue";
      explanation = "Revenue earned but not yet billed increases accounts receivable.";
    } else if (/depreciation|depreciate/.test(lower)) {
      debit = "Depreciation expense";
      credit = "Accumulated depreciation";
      explanation = "Depreciation records an expense and increases the contra-asset account.";
    } else if (/bad debt|allowance|uncollectible/.test(lower)) {
      debit = "Bad debt expense";
      credit = "Allowance for doubtful accounts";
      explanation = "Estimated uncollectible accounts create an expense and an allowance contra-asset.";
    } else {
      debit = "Adjustment expense";
      credit = "Adjustment payable";
      explanation = "Review this suggested adjustment and verify the accounts with the course instructor.";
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
    const amount = extractAmount(text);

    if (!amount || amount <= 0) {
      return {
        error: "Include a positive dollar amount, such as $450 or 450 dollars."
      };
    }

    let debit = "Cash";
    let credit = "Sales revenue";
    let explanation = "Cash is received and the business records sales revenue.";

    if (/loan|borrow/.test(lower)) {
      debit = "Cash";
      credit = "Loan payable";
      explanation = "Borrowing money increases cash and creates a loan liability.";
    } else if (/owner|capital|investment|invest/.test(lower)) {
      debit = "Cash";
      credit = "Owner's equity";
      explanation = "Owner investment increases cash and owner's equity.";
    } else if (/paid|payment|buy|bought|purchase|expense|rent|supplies|bill|invoice/.test(lower)) {
      if (/customer|client|invoice|accounts receivable|receivable/.test(lower) && /paid|payment|collected|received/.test(lower)) {
        debit = "Cash";
        credit = "Accounts receivable";
        explanation = "Receiving payment from a customer reduces accounts receivable and increases cash.";
      } else if (/rent/.test(lower)) {
        debit = "Rent expense";
        credit = /cash|paid/.test(lower) ? "Cash" : "Accounts payable";
        explanation = /cash|paid/.test(lower)
          ? "Paying rent records an expense and reduces cash."
          : "Rent incurred on credit creates an expense and a liability.";
      } else if (/supplies|office/.test(lower)) {
        debit = "Office supplies";
        credit = /on credit|on account|invoice|bill/.test(lower) ? "Accounts payable" : "Cash";
        explanation = /on credit|on account|invoice|bill/.test(lower)
          ? "Supplies purchased on credit increase supplies and accounts payable."
          : "Purchasing supplies records an asset and reduces cash.";
      } else if (/on credit|on account|invoice|bill/.test(lower)) {
        debit = "Expense";
        credit = "Accounts payable";
        explanation = "An expense incurred on credit creates a liability.";
      } else {
        debit = "Expense";
        credit = "Cash";
        explanation = "The payment records an expense and reduces cash.";
      }
    } else if (/customer|client|sale|sold|service|revenue/.test(lower)) {
      if (/credit|invoice|on account|billed/.test(lower)) {
        debit = "Accounts receivable";
        credit = "Sales revenue";
        explanation = "A credit sale creates a customer receivable and records sales revenue.";
      } else {
        debit = "Cash";
        credit = "Sales revenue";
        explanation = "A cash sale increases cash and records sales revenue.";
      }
    }

    return {
      amount: amount,
      debit: debit,
      credit: credit,
      description: text.trim().slice(0, 80),
      explanation: explanation
    };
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
    adjustmentStatus.textContent = "Adjustment added to the worksheet.";
  });

  clearAdjustments.addEventListener("click", function () {
    adjustments = [];
    storage.set("adjustments", adjustments);
    renderAdjustmentWorksheet();
    renderTrialBalance();
  });

  salesForm.addEventListener("input", updateSalesEntry);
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
      lines: [
        [analyzedTransaction.debit, analyzedTransaction.amount, 0],
        [analyzedTransaction.credit, 0, analyzedTransaction.amount]
      ]
    };

    postedTransactions.push(transaction);
    storage.set("salesJournalTransactions", postedTransactions);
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
    formStatus.textContent = "Journal entry added \u2713";
    descriptionInput.value = "";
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
    storage.set("salesJournalTransactions", postedTransactions);
    renderPostedTransactions();
  });
  addJournalLine.addEventListener("click", addJournalEntryLine);
  addJournalEntryLine();
  addJournalEntryLine();
  salesDate.value = "";
  renderPostedTransactions();
  renderAdjustmentWorksheet();
  updateSalesEntry();

  // ----------------------------------------------------------
  // 6. Start up.
  // ----------------------------------------------------------
  renderListings();
  showView();
})();
