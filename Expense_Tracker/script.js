const expenseName = document.querySelector(".expenseName");
const expenseAmt = document.querySelector(".expenseAmt");
const incomeName = document.querySelector(".incomeName");
const incomeAmt = document.querySelector(".incomeAmt");
const addExpense = document.querySelector(".addExpense");
const addIncome = document.querySelector(".addIncome");
const resultHeadings = document.querySelectorAll(".resultContainer h3");

let totalIncome = 0;
let totalExpense = 0;
let balance = 0;

function updateResult(){
    balance = totalIncome > totalExpense? totalIncome - totalExpense: totalExpense - totalIncome;
    resultHeadings[0].innerHTML = `Income: $${totalIncome}`;
    resultHeadings[1].innerHTML = `Expense: $${totalExpense}`;
    resultHeadings[2].innerHTML = `Balance: $${balance}`;
}


addIncome.addEventListener("click", () => {
    const input = incomeAmt.value.trim();
    totalIncome += input;
    updateResult();
})
