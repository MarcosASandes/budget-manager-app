let errors = []; // Para deshabilitar submits

/*
  DOM ELEMENTS
*/

// Welcome Screen
const welcomeScreen = document.querySelector(".welcome");
const welcomeForm = document.querySelector(".welcome__content__form");
const welcomeNameInput = document.querySelector("#txtName");
const welcomeNameError = document.querySelector(
  ".welcome__content__form__container__error",
);
const welcomeInitialBudgetInput = document.querySelector("#numBudgetInitial");
const welcomeInitialBudgetError = document.querySelector(
  ".welcome__budget--error",
);
const submitWelcomeBtn = document.querySelector(
  ".welcome__content__form__submit",
);

// Dashboard Screen
const dashboardScreen = document.querySelector(".dashboard");
const dashboardUserNameSpanHeader = document.querySelector(
  ".header__content__session p span",
);
const dashboardUserNameTitle = document.querySelector(".main__content h3 span");
const dashboardLogoutBtn = document.querySelector(
  ".header__content__session button",
);
const dashboardRemainingBudget = document.querySelector(
  ".dashboard__main__bento__item__body h4",
);
const dashboardInitialBudget = document.querySelector(
  ".item__body__initial__budget",
);
const dashboardAddExpenseForm = document.querySelector(
  ".bento__item__add__form",
);
const dashboardExpenseAmountInput = document.querySelector("#numAmount");
const dashboardExpenseAmountError = document.querySelector(
  ".bento__item__add__form__container p",
);
const dashboardExpenseNameInput = document.querySelector("#txtNameExpense");
const dashboardExpenseNameError = document.querySelector(
  ".bento__item__add__form__container:nth-child(2) p",
);
const dashboardAddExpenseSubmitBtn = document.querySelector(
  ".bento__item__add__form__submit",
);
const dashboardExpensesListCount = document.querySelector(
  ".bento__list__headings__subtitle span",
);
const dashboardNoExpensesFound = document.querySelector(".bento__list__empty");
const dashboardExpensesList = document.querySelector(".bento__list__expenses");

/*
  CLASSES
*/

class Session {
  constructor(username, initialBudget, expenses = []) {
    this.username = username;
    this.initialBudget = initialBudget;
    this.expenses = expenses.map((e) => new Expense(e.amount, e.name, e.id));
  }

  get remainingBudget() {
    return this.expenses.reduce(
      (acc, item) => acc - item.amount,
      this.initialBudget,
    );
  }

  getExpensesCount() {
    return this.expenses.length;
  }

  deleteExpenseById(id) {
    const idx = this.expenses.findIndex((e) => e.id === id);
    if (idx !== -1) {
      this.expenses.splice(idx, 1);
    }
  }
}

class Expense {
  constructor(amount, name, id = crypto.randomUUID()) {
    this.id = id;
    this.amount = amount;
    this.name = name;
  }
}

class UI {
  static test() {
    console.log("UI TEST");
  }

  static showWelcomeScreen() {
    welcomeScreen.style.display = "block";
  }

  static hideWelcomeScreen() {
    welcomeScreen.style.display = "none";
  }

  static showWelcomeNameError(message) {
    welcomeNameError.textContent = message;
    welcomeNameError.style.display = "block";
  }

  static hideWelcomeNameError() {
    welcomeNameError.style.display = "none";
  }

  static showWelcomeInitialBudgetError(message) {
    welcomeInitialBudgetError.textContent = message;
    welcomeInitialBudgetError.style.display = "block";
  }

  static hideWelcomeInitialBudgetError() {
    welcomeInitialBudgetError.style.display = "none";
  }

  static disableWelcomeSubmitBtn() {
    if (!submitWelcomeBtn.disabled) {
      submitWelcomeBtn.disabled = true;
    }
  }

  static enableWelcomeSubmitBtn() {
    if (submitWelcomeBtn.disabled) {
      submitWelcomeBtn.disabled = false;
    }
  }

  static showDashboardScreen() {
    dashboardScreen.style.display = "block";
  }

  static hideDashboardScreen() {
    dashboardScreen.style.display = "none";
  }

  static setUserNameToShow(name) {
    dashboardUserNameSpanHeader.textContent = name;
    dashboardUserNameTitle.textContent = name;
  }

  static setInitialBudget(budget) {
    dashboardInitialBudget.textContent = `$ ${budget}`;
  }

  static setRemainingBudget(budget) {
    dashboardRemainingBudget.textContent = `$ ${budget}`;
  }

  static showExpenseAmountError(message) {
    dashboardExpenseAmountError.textContent = message;
    dashboardExpenseAmountError.style.display = "block";
  }

  static hideExpenseAmountError() {
    dashboardExpenseAmountError.style.display = "none";
  }

  static showExpenseNameError(message) {
    dashboardExpenseNameError.textContent = message;
    dashboardExpenseNameError.style.display = "block";
  }

  static hideExpenseNameError() {
    dashboardExpenseNameError.style.display = "none";
  }

  static setExpensesListCount(count) {
    dashboardExpensesListCount.textContent = count;
  }

  static showNoExpensesFound() {
    dashboardNoExpensesFound.style.display = "flex";
  }

  static hideNoExpensesFound() {
    dashboardNoExpensesFound.style.display = "none";
  }

  static showExpensesList() {
    dashboardExpensesList.style.display = "flex";
  }

  static hideExpensesList() {
    dashboardExpensesList.style.display = "none";
  }

  static disableDashboardSubmitBtn() {
    if (!dashboardAddExpenseSubmitBtn.disabled) {
      dashboardAddExpenseSubmitBtn.disabled = true;
    }
  }

  static enableDashboardSubmitBtn() {
    if (dashboardAddExpenseSubmitBtn.disabled) {
      dashboardAddExpenseSubmitBtn.disabled = false;
    }
  }

  static cleanErrorsInScreen() {
    if (dashboardExpenseAmountError.style.display === "block") {
      dashboardExpenseAmountError.style.display = "none";
    }

    if ((dashboardExpenseNameError.style.display = "block")) {
      dashboardExpenseNameError.style.display = "none";
    }
  }
}

document.addEventListener("DOMContentLoaded", setInitialScreen);
welcomeNameInput.addEventListener("blur", validateWelcomeForm);
welcomeInitialBudgetInput.addEventListener("blur", validateWelcomeForm);
submitWelcomeBtn.addEventListener("click", login);
dashboardLogoutBtn.addEventListener("click", cleanSession);
dashboardExpenseAmountInput.addEventListener("blur", validateAddExpenseForm);
dashboardExpenseNameInput.addEventListener("blur", validateAddExpenseForm);
dashboardAddExpenseSubmitBtn.addEventListener("click", addExpense);

function login(e) {
  e.preventDefault();

  const nameValue = welcomeNameInput.value;
  const initialBudgetValue = welcomeInitialBudgetInput.value;

  if (nameValue.length > 0 && initialBudgetValue > 0) {
    const newSession = new Session(nameValue, initialBudgetValue);
    localStorage.setItem("userLogged", JSON.stringify(newSession));
    welcomeForm.reset();
    setInitialScreen();
  } else {
    addErrorsArray(e.target.id);
    if (e.target.id === "txtName") {
      UI.showWelcomeNameError("Debes colocar datos válidos");
      return;
    }
    UI.showWelcomeInitialBudgetError("Debes colocar datos válidos");
  }
}

function addExpense(e) {
  e.preventDefault();
  const expenseAmountValue = Number(dashboardExpenseAmountInput.value);
  const expenseNameValue = dashboardExpenseNameInput.value;
  if (expenseAmountValue > 0 && expenseNameValue.length > 0) {
    const newExpense = new Expense(expenseAmountValue, expenseNameValue);
    dashboardAddExpenseForm.reset();
    const user = getUserLoggedData();
    user.expenses.push(newExpense);
    localStorage.setItem("userLogged", JSON.stringify(user));
    setInitialScreen();
  } else {
    addErrorsArray(e.target.id);
    if (e.target.id === "numAmount") {
      UI.showExpenseAmountError("Debes colocar datos válidos");
      return;
    }
    UI.showExpenseNameError("Debes colocar datos válidos");
  }
}

function validateAddExpenseForm(e) {
  e.target.id === "numAmount"
    ? validateAddExpenseAmount(e)
    : validateAddExpenseName(e);
}

function validateAddExpenseAmount(event) {
  const value = event.target.value;
  if (value < 1) {
    addErrorsArray(event.target.id);
    UI.showExpenseAmountError("Debes colocar un monto válido");
  } else {
    deleteErrorsArray(event.target.id);
    UI.hideExpenseAmountError();
  }
}

function validateAddExpenseName(event) {
  const value = event.target.value;
  if (value.trim().length < 1) {
    addErrorsArray(event.target.id);
    UI.showExpenseNameError("Debes colocar un nombre de gasto válido");
  } else {
    deleteErrorsArray(event.target.id);
    UI.hideExpenseNameError();
  }
}

function validateWelcomeForm(e) {
  e.target.id === "txtName"
    ? validateWelcomeName(e)
    : validateWelcomeInitialBudget(e);
}

function validateWelcomeName(event) {
  const value = event.target.value;
  if (value.trim().length < 1) {
    addErrorsArray(event.target.id);
    UI.showWelcomeNameError("Debes colocar un nombre");
  } else {
    deleteErrorsArray(event.target.id);
    UI.hideWelcomeNameError();
  }
}

function validateWelcomeInitialBudget(event) {
  const value = event.target.value;
  if (value < 1) {
    addErrorsArray(event.target.id);
    UI.showWelcomeInitialBudgetError("Debes colocar un presupuesto válido");
  } else {
    deleteErrorsArray(event.target.id);
    UI.hideWelcomeInitialBudgetError();
  }
}

function addErrorsArray(target) {
  if (!errors.includes(target)) {
    errors.push(target);
  }
  if (errors.length > 0) {
    if (target === "txtName" || target === "numBudgetInitial") {
      UI.disableWelcomeSubmitBtn();
      return;
    }
    UI.disableDashboardSubmitBtn();
  }
}

function deleteErrorsArray(target) {
  if (errors.includes(target)) {
    const idx = errors.findIndex((t) => t === target);
    errors.splice(idx, 1);
  }
  if (errors.length == 0) {
    if (target === "txtName" || target === "numBudgetInitial") {
      UI.enableWelcomeSubmitBtn();
      return;
    }
    UI.enableDashboardSubmitBtn();
  }
}

function cleanSession() {
  localStorage.removeItem("userLogged");
  errors = [];
  UI.cleanErrorsInScreen();
  setInitialScreen();
}

function setInitialScreen() {
  if (isLogged()) {
    const user = getUserLoggedData();
    UI.setUserNameToShow(user.username);
    UI.setInitialBudget(user.initialBudget);
    UI.setRemainingBudget(user.remainingBudget);
    UI.setExpensesListCount(user.getExpensesCount());
    UI.hideWelcomeScreen();
    UI.showDashboardScreen();

    if (!isExpenseListEmpty()) {
      UI.hideNoExpensesFound();
      UI.showExpensesList();
      setUpExpensesInScreen(user.expenses);
    } else {
      UI.showNoExpensesFound();
      UI.hideExpensesList();
    }
  } else {
    UI.showWelcomeScreen();
    UI.hideDashboardScreen();
  }
}

function setUpExpensesInScreen(expenses) {
  dashboardExpensesList.innerHTML = "";
  expenses.forEach((e) => {
    // creación de los elementos
    const article = document.createElement("article");
    article.classList.add("bento__list__expenses__item");

    const h5 = document.createElement("h5");
    h5.classList.add("bento__list__expenses__item__name");
    h5.textContent = e.name;
    article.appendChild(h5);

    const div = document.createElement("div");
    div.classList.add("bento__list__expenses__item__info");

    const p = document.createElement("p");
    p.textContent = e.amount;

    const btn = document.createElement("button");
    btn.onclick = () => deleteExpense(e.id);
    btn.innerHTML = `<span class="material-symbols-outlined">delete</span>`;

    div.appendChild(p);
    div.appendChild(btn);
    article.appendChild(div);

    dashboardExpensesList.appendChild(article);
  });
}

function deleteExpense(id) {
  const user = getUserLoggedData();
  user.deleteExpenseById(id);
  localStorage.setItem("userLogged", JSON.stringify(user));
  setInitialScreen();
}

function isLogged() {
  return localStorage.getItem("userLogged") != undefined;
}

function getUserLoggedData() {
  const raw = JSON.parse(localStorage.getItem("userLogged"));
  if (!raw) return null;
  return new Session(raw.username, Number(raw.initialBudget), raw.expenses);
}

function isExpenseListEmpty() {
  let isEmpty = true;
  const sessionUser = getUserLoggedData();
  if (sessionUser != null) {
    isEmpty = sessionUser?.expenses?.length > 0 ? false : true;
  }
  return isEmpty;
}
