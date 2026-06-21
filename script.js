const incomeText = document.querySelector("#tincometext");
const expenseText = document.querySelector("#expensestext");
const totalSpends = document.querySelector("#totalspends");
const descinp = document.querySelector("#descinp");
const amountinp = document.querySelector("#amountinp");
const categoryoptions = document.querySelector("#categoryop");
const submitbtn = document.querySelector("#sbtn");
const buttons = document.querySelectorAll(".type-btn");

let entryType = "";

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    buttons.forEach((btn) => btn.classList.remove("active"));

    e.target.classList.add("active");
    entryType = e.target.dataset.type;
  });
});

function typeValue() {
  const selectedValue = document.getElementById("categoryop").value;
  //   console.log(selectedValue);
  return selectedValue;
}

let descType = "";

descinp.addEventListener("input", (e) => {
  descType = e.target.value.trim();
});

let amount = "";

amountinp.addEventListener("input", (e) => {
  amount = Number(e.target.value);
});

submitbtn.addEventListener("click", () => {
  let selectOption = typeValue();
  if (!entryType || !descType || !amount || !selectOption) {
    return alert("Enter Fields");
  }

  let data = {
    type: entryType,
    description: descType,
    amount: amount,
    category: selectOption,
  };

  let existingData = JSON.parse(sessionStorage.getItem("data")) || [];

  existingData.push(data);

  localStorage.setItem("data", JSON.stringify(existingData));
  console.log(existingData);

  descinp.value = "";
  amountinp.value = "";
  categoryoptions.value = "";
  entryType = "";
  descType = "";
  amount = "";

  buttons.forEach((btn) => btn.classList.remove("active"));
  calculateTotals();
});

function calculateTotals() {
  const data = JSON.parse(sessionStorage.getItem("data")) || [];

  let income = 0;
  let expense = 0;

  data.forEach((item) => {
    if (item.type === "income") {
      income += Number(item.amount);
    } else {
      expense += Number(item.amount);
    }
  });

  incomeText.textContent = income;
  expenseText.textContent = expense;
  totalSpends.textContent = income - expense;
}
