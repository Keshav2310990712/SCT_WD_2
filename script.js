const buttons = document.querySelectorAll("button");
const result = document.getElementById("result");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const buttonValue = button.textContent;

    if (buttonValue === "C") {
      clearResult();
    } else if (buttonValue === "=") {
      calculateResult();
    } else {
      appendValue(buttonValue);
    }
  });
});

function clearResult() {
  result.value = "";
}

function calculateResult() {
  try {
    result.value = eval(result.value);
  } catch {
    result.value = "Error";
  }
}

function appendValue(buttonValue) {
  result.value += buttonValue;
}
