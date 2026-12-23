const form = document.querySelector("#calculator-form");
const result = document.querySelector("#result");

const operations = {
  add: (first, second) => first + second,
  subtract: (first, second) => first - second,
  multiply: (first, second) => first * second,
  divide: (first, second) => first / second,
};

form.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-operation]");
  if (!button) return;

  if (!form.reportValidity()) return;

  const first = Number(form.elements["first-number"].value);
  const second = Number(form.elements["second-number"].value);
  const operation = button.dataset.operation;

  if (operation === "divide" && second === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  }

  const answer = operations[operation](first, second);
  result.textContent = `Result: ${answer}`;
});
