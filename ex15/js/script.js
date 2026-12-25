const exprEl = document.getElementById("phep-tinh");
const resultEl = document.getElementById("ket-qua");
const buttons = document.querySelectorAll(".luoiphim button");

let expr = "";

function sanitizeAndTokenize(raw) {
  const normalized = raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

  if (!/^[0-9+\-*/().%]+$/.test(normalized)) {
    throw new Error("Invalid");
  }

  const tokens = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];

    if ((ch >= "0" && ch <= "9") || ch === ".") {
      let num = ch;
      i++;
      while (i < normalized.length && ((normalized[i] >= "0" && normalized[i] <= "9") || normalized[i] === ".")) {
        num += normalized[i];
        i++;
      }
      if ((num.match(/\./g) || []).length > 1 || num === ".") {
        throw new Error("Invalid number");
      }
      tokens.push({ type: "num", value: Number(num) });
    } else if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i++;
    } else if ("+-*/%".includes(ch)) {
      const prev = tokens[tokens.length - 1];
      const isUnary =
        !prev ||
        (prev.type === "op") ||
        (prev.type === "paren" && prev.value === "(");

      if (isUnary && (ch === "+" || ch === "-")) {
        tokens.push({ type: "num", value: 0 });
      }
      tokens.push({ type: "op", value: ch });
      i++;
    } else {
      throw new Error("Unexpected");
    }
  }

  return tokens;
}

function evalTokens(tokens) {
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };
  const output = [];
  const ops = [];

  for (const t of tokens) {
    if (t.type === "num") {
      output.push(t.value);
    } else if (t.type === "op") {
      while (
        ops.length &&
        ops[ops.length - 1] !== "(" &&
        precedence[ops[ops.length - 1]] >= precedence[t.value]
      ) {
        output.push(ops.pop());
      }
      ops.push(t.value);
    } else if (t.value === "(") {
      ops.push("(");
    } else if (t.value === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") {
        output.push(ops.pop());
      }
      if (!ops.length) throw new Error("Paren");
      ops.pop();
    }
  }

  while (ops.length) {
    const op = ops.pop();
    if (op === "(") throw new Error("Paren");
    output.push(op);
  }

  const stack = [];
  for (const item of output) {
    if (typeof item === "number") {
      stack.push(item);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) throw new Error("Syntax");
      if (item === "+") stack.push(a + b);
      else if (item === "-") stack.push(a - b);
      else if (item === "*") stack.push(a * b);
      else if (item === "/") {
        if (b === 0) throw new Error("DivZero");
        stack.push(a / b);
      } else if (item === "%") {
        if (b === 0) throw new Error("DivZero");
        stack.push(a % b);
      }
    }
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) {
    throw new Error("Result");
  }
  return stack[0];
}

function formatNumber(n) {
  return String(Number(n.toPrecision(12)));
}

function updateDisplay() {
  exprEl.textContent = expr;
}

function clearAll() {
  expr = "";
  exprEl.textContent = "";
  resultEl.textContent = "0";
}

function calculate() {
  if (!expr.trim()) return;
  try {
    const tokens = sanitizeAndTokenize(expr);
    const val = evalTokens(tokens);
    resultEl.textContent = formatNumber(val);
  } catch (err) {
    resultEl.textContent = err.message === "DivZero" ? "Lỗi chia 0" : "Lỗi";
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "equals") {
      calculate();
    } else if (value) {
      expr += value;
      updateDisplay();
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if ((key >= "0" && key <= "9") || ["+", "-", "*", "/", "%", "(", ")", "."].includes(key)) {
    const map = { "*": "×", "/": "÷" };
    expr += map[key] || key;
    updateDisplay();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    expr = expr.slice(0, -1);
    updateDisplay();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  }
});
