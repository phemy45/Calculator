const buttonsEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");

for (let i = 0; i < buttonsEl.length; i++) {
  buttonsEl[i].addEventListener("click", () => {
    const buttonValue = buttonsEl[i].textContent;

    if (buttonValue === "C") {
      clearResult();
    } else if (buttonValue === "=") {
      calculateResult();
    } else if (buttonValue.toLowerCase() === "backspace") {
      deleteLastChar();
    } else {
      appendValue(buttonValue);
    }
  });
}

function clearResult() {
  inputFieldEl.value = "";
}

function calculateResult() {
  try {
    inputFieldEl.value = eval(inputFieldEl.value);
  } catch {
    inputFieldEl.value = "Error";
  }
}

function appendValue(buttonValue) {
  inputFieldEl.value += buttonValue;
}

function deleteLastChar() {
  inputFieldEl.value = inputFieldEl.value.slice(0, -1);
}

// 👇 enable keyboard Backspace key to work
document.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    event.preventDefault(); // prevents browser from going back
    deleteLastChar();
  }
});
