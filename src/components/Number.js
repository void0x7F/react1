import "./Number.css";

function Number() {
  function calcFactorial(n) {
    if (n < 0) return "Ошибка";
    if (n > 170) return "Infinity";
    if (n === 0 || n === 1) return 1;

    let res = 1;
    for (let i = 2; i <= n; i++) {
      res *= i;
    }
    return res;
  }

  function handleFactorial(e) {
    const val = e.target.value.trim();
    const out = document.getElementById("fact-result");
    if (val === "") return (out.textContent = "");

    const num = parseInt(val, 10);
    out.textContent = isNaN(num) ? "Не число" : calcFactorial(num);
  }

  function handlePower() {
    const baseVal = document.getElementById("pow-base").value.trim();
    const expVal = document.getElementById("pow-exp").value.trim();
    const out = document.getElementById("pow-result");

    if (baseVal === "" || expVal === "") return (out.textContent = "");

    const base = parseFloat(baseVal);
    const exp = parseFloat(expVal);

    if (isNaN(base) || isNaN(exp)) {
      out.textContent = "Не число";
    } else {
      out.textContent = Math.pow(base, exp);
    }
  }

  function calcFibonacci(n) {
    if (n < 0) return "Ошибка";
    if (n > 1476) return "Infinity";
    if (n === 0) return 0;
    if (n === 1) return 1;

    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
      const next = a + b;
      a = b;
      b = next;
    }
    return b;
  }

  function handleFibonacci(e) {
    const val = e.target.value.trim();
    const out = document.getElementById("fib-result");
    if (val === "") return (out.textContent = "");

    const num = parseInt(val, 10);
    out.textContent = isNaN(num) ? "Не число" : calcFibonacci(num);
  }

  return (
    <div className="number">
      <h2>Number operations</h2>
      <ul>
        <li>
          <h3>Factorial</h3>
          <div className="math-row">
            <input type="text" className="num-input" onInput={handleFactorial} />
            <span>! = </span>
            <span id="fact-result" className="result"></span>
          </div>
        </li>

        <li>
          <h3>Power</h3>
          <div className="math-row">
            <input type="text" id="pow-base" className="num-input" onInput={handlePower} />
            <span>&nbsp;^&nbsp;</span>
            <input type="text" id="pow-exp" className="num-input" onInput={handlePower} />
            <span>&nbsp;=&nbsp;</span>
            <span id="pow-result" className="result"></span>
          </div>
        </li>

        <li>
          <h3>Fibonacci</h3>
          <div className="math-row">
            <span>F(</span>
            <input type="text" className="num-input" onInput={handleFibonacci} />
            <span>) = </span>
            <span id="fib-result" className="result"></span>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default Number;
