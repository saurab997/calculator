const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function del() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  // Numbers & operators
  if ("0123456789+-*/.".includes(e.key)) {
    appendToDisplay(e.key);
  }

  // Enter = calculate
  else if (e.key === "Enter") {
    e.preventDefault();
    calculate();
  }

  // Backspace = delete one
  else if (e.key === "Backspace") {
    del();
  }

  // Escape = clear display
  else if (e.key === "Escape") {
    clearDisplay();
  }
});
