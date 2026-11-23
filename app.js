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
      if (link.getAttribute("href") === "#" + current) {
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
    emptyMessage.hidden = matches.length > 0;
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
  const cardSales = document.getElementById("card-sales");
  const debitAccount = document.getElementById("debit-account");
  const creditAccount = document.getElementById("credit-account");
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
  let postedTransactions = storage.get("salesJournalTransactions", []);

  function money(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(value);
  }

  function todayForInput() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60 * 1000).toISOString().slice(0, 10);
  }

  function updateSalesEntry() {
    const amount = Math.max(0, Number(cardSales.value) || 0);
    const debitName = debitAccount.value.trim() || "Debit account";
    const creditName = creditAccount.value.trim() || "Credit account";
    const debits = amount;
    const credits = amount;
    const difference = debits - credits;

    entryLines.replaceChildren();

    [
      [debitName, amount, 0],
      [creditName, 0, amount]
    ].forEach(function (line) {
      const row = document.createElement("tr");
      const account = document.createElement("td");
      const debit = document.createElement("td");
      const credit = document.createElement("td");
      account.textContent = line[0];
      debit.textContent = line[1] ? money(line[1]) : "\u2014";
      credit.textContent = line[2] ? money(line[2]) : "\u2014";
      row.append(account, debit, credit);
      entryLines.append(row);
    });

    debitTotal.textContent = money(debits);
    creditTotal.textContent = money(credits);
    const dateText = salesDate.value
      ? new Date(salesDate.value + "T00:00:00").toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        })
      : "Select a date";
    entryDate.textContent = dateText;

    const isBalanced = Math.abs(difference) < 0.005;
    balanceStatus.textContent = isBalanced
      ? "Balanced \u2713"
      : "Needs review: " + money(Math.abs(difference)) + " difference";
    balanceStatus.classList.toggle("unbalanced", !isBalanced);
  }

  function createEntry() {
    const amount = Math.max(0, Number(cardSales.value) || 0);

    return [
      [debitAccount.value.trim(), amount, 0],
      [creditAccount.value.trim(), 0, amount]
    ];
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
  }

  salesForm.addEventListener("input", updateSalesEntry);
  salesForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!salesForm.checkValidity()) {
      salesForm.reportValidity();
      return;
    }

    const gross = Number(cardSales.value);
    if (gross <= 0) {
      formStatus.textContent = "Enter an amount greater than $0.";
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
      debitAccount.value = "";
      creditAccount.value = "";
      cardSales.value = "1840";
      salesDate.value = todayForInput();
      formStatus.textContent = "";
      updateSalesEntry();
    });
  });
  clearJournal.addEventListener("click", function () {
    postedTransactions = [];
    storage.set("salesJournalTransactions", postedTransactions);
    renderPostedTransactions();
  });
  salesDate.value = todayForInput();
  debitAccount.value = "Cash";
  creditAccount.value = "Sales revenue";
  renderPostedTransactions();
  updateSalesEntry();

  // ----------------------------------------------------------
  // 6. Start up.
  // ----------------------------------------------------------
  renderListings();
  showView();
})();
