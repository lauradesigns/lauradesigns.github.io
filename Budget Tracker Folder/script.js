
// ======================================
// CURRENCY FORMAT
// ======================================

function formatCurrency(number) {

    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(number);

}


// ======================================
// LOAN CALCULATOR
// ======================================

function calculateLoan() {

    const loanAmount = parseFloat(
        document.getElementById("loan-amount").value
    );

    const interestRate = parseFloat(
        document.getElementById("Interest").value
    );

    const months = parseInt(
        document.getElementById("months-to-pay").value
    );

    const paymentEl = document.getElementById("monthly-payment");


    // Check valid details

    if (
        !Number.isFinite(loanAmount) ||
        !Number.isFinite(interestRate) ||
        !Number.isFinite(months) ||
        loanAmount <= 0 ||
        loanAmount > 500000 ||
        interestRate < 0 ||
        interestRate > 100 ||
        months <= 0 ||
        months > 600
    ) {

        paymentEl.textContent = "Please enter valid loan details.";

        return;

    }


    // Calculate monthly interest

    const monthlyRate = interestRate / 100 / 12;

    let monthlyPayment;


    if (monthlyRate === 0) {

        monthlyPayment = loanAmount / months;

    } else {

        monthlyPayment =
            loanAmount * monthlyRate /
            (1 - Math.pow(1 + monthlyRate, -months));

    }


    // Display monthly payment

    paymentEl.textContent =
        "Monthly Payment: " + formatCurrency(monthlyPayment);

}


// ======================================
// EXPENSE TRACKER ELEMENTS
// ======================================

const balanceEl = document.getElementById("balance");

const incomeAmountEl = document.getElementById("income-amount");

const expenseAmountEl = document.getElementById("expense-amount");

const transactionListEl = document.getElementById("transaction-list");

const transactionFormEl = document.getElementById("transaction-form");

const descriptionEl = document.getElementById("description");

const amountEl = document.getElementById("amount");


// ======================================
// LOCAL STORAGE
// ======================================

let transactions = [];

try {

    const savedTransactions = JSON.parse(
        localStorage.getItem("transactions")
    );

    if (Array.isArray(savedTransactions)) {

        transactions = savedTransactions.filter(transaction =>
            transaction &&
            Number.isFinite(transaction.amount) &&
            typeof transaction.description === "string"
        );

    }

} catch (error) {

    transactions = [];

}


// ======================================
// ADD TRANSACTION
// ======================================

transactionFormEl.addEventListener("submit", addTransaction);


function addTransaction(e) {

    e.preventDefault();


    // Get form values

    const description = descriptionEl.value.trim();

    const amount = parseFloat(amountEl.value);


    // Validate form

    if (
        description === "" ||
        !Number.isFinite(amount) ||
        amount === 0
    ) {

        alert("Please enter a description and a valid amount.");

        return;

    }


    // Create transaction

    const transaction = {

        id: Date.now(),

        description: description,

        amount: Math.round(amount * 100) / 100

    };


    // Add transaction

    transactions.push(transaction);


    // Save and update

    saveTransactions();

    updateTransactionList();

    updateSummary();


    // Clear form

    transactionFormEl.reset();

}


// ======================================
// SAVE TRANSACTIONS
// ======================================

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// ======================================
// DISPLAY TRANSACTIONS
// ======================================

function updateTransactionList() {

    transactionListEl.innerHTML = "";


    // Show newest transactions first

    const sortedTransactions = [...transactions].reverse();


    sortedTransactions.forEach(transaction => {

        const transactionEl = createTransactionElement(transaction);

        transactionListEl.appendChild(transactionEl);

    });

}


// ======================================
// CREATE TRANSACTION ELEMENT
// ======================================

function createTransactionElement(transaction) {

    const li = document.createElement("li");

    li.classList.add("transaction");

    li.classList.add(
        transaction.amount > 0 ? "income" : "expense"
    );


    // Description

    const description = document.createElement("span");

    description.textContent = transaction.description;


    // Amount and delete button

    const details = document.createElement("span");

    details.style.display = "flex";

    details.style.alignItems = "center";

    details.style.gap = "8px";


    // Display amount

    const amountText = document.createTextNode(
        formatCurrency(transaction.amount)
    );

    details.appendChild(amountText);


    // Delete button

    const deleteButton = document.createElement("button");

    deleteButton.classList.add("delete-btn");

    deleteButton.type = "button";

    deleteButton.textContent = "×";

    deleteButton.setAttribute(
        "aria-label",
        "Delete transaction"
    );


    deleteButton.addEventListener("click", () => {

        removeTransaction(transaction.id);

    });


    details.appendChild(deleteButton);


    // Add elements to transaction

    li.appendChild(description);

    li.appendChild(details);

    return li;

}


// ======================================
// UPDATE BALANCE AND SUMMARY
// ======================================

function updateSummary() {


    // Calculate balance

    const balance = transactions.reduce(
        (total, transaction) =>
            total + transaction.amount,
        0
    );


    // Calculate income

    const income = transactions

        .filter(transaction => transaction.amount > 0)

        .reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );


    // Calculate expenses

    const expenses = transactions

        .filter(transaction => transaction.amount < 0)

        .reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );


    // Update displayed values

    balanceEl.textContent = formatCurrency(balance);

    incomeAmountEl.textContent = formatCurrency(income);

    expenseAmountEl.textContent = formatCurrency(
        Math.abs(expenses)
    );

}


// ======================================
// DELETE TRANSACTION
// ======================================

function removeTransaction(id) {

    // Remove selected transaction

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );


    // Save updated transactions

    saveTransactions();


    // Update screen

    updateTransactionList();

    updateSummary();

}


// ======================================
// INITIAL DISPLAY
// ======================================

// Calculate initial loan payment

calculateLoan();


// Display saved transactions

updateTransactionList();


// Display initial balance

updateSummary();
