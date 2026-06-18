/**
 * Tests for the calculator's evaluate() function exposed via window.__calc.
 * The IIFE in app.js binds everything to the DOM, so we set up a minimal DOM
 * environment with jsdom (Jest default) before requiring the module.
 */

// ─── DOM bootstrap (must happen before require) ─────────────────────────────
document.body.innerHTML = `
  <div id="history"></div>
  <div id="current"></div>
  <div class="buttons">
    <button data-action="clear">C</button>
    <button data-action="delete">DEL</button>
    <button data-action="equals">=</button>
    <button data-value="1">1</button>
    <button data-value="+">+</button>
  </div>
`;

// Load the IIFE — it self-executes and attaches window.__calc
require('./app.js');

const { evaluate } = window.__calc;

// ─── Tests ───────────────────────────────────────────────────────────────────

describe('evaluate()', () => {
  test('happy path: basic arithmetic returns correct result', () => {
    expect(evaluate('2+3')).toBe('5');
    expect(evaluate('10-4')).toBe('6');
    expect(evaluate('3*4')).toBe('12');
    expect(evaluate('8/2')).toBe('4');
  });

  test('happy path: floating point result is trimmed of noise', () => {
    // 0.1 + 0.2 in raw JS is 0.30000000000000004; calculator should tidy it
    const result = evaluate('0.1+0.2');
    expect(result).toBe('0.3');
  });

  test('edge case: empty / falsy expression returns Error', () => {
    expect(evaluate('')).toBe('Error');
    expect(evaluate(null)).toBe('Error');
    expect(evaluate(undefined)).toBe('Error');
  });

  test('edge case: division by zero returns Error', () => {
    expect(evaluate('1/0')).toBe('Error');
    expect(evaluate('-1/0')).toBe('Error');
  });

  test('edge case: expression with disallowed characters is rejected', () => {
    // Semicolons, letters, backticks etc. must never be evaluated
    expect(evaluate('alert(1)')).toBe('Error');
    expect(evaluate('2;2')).toBe('Error');
    expect(evaluate('`2`')).toBe('Error');
    expect(evaluate('2a+3')).toBe('Error');
  });

  test('error path: syntactically malformed expression returns Error', () => {
    expect(evaluate('2+')).toBe('Error');
    expect(evaluate('*3')).toBe('Error');
    expect(evaluate('((2+3')).toBe('Error');
  });
});

// ─── Integration: DOM + handleButton via click events ────────────────────────

describe('DOM integration', () => {
  beforeEach(() => {
    // Reset calculator state by clicking "C"
    document.querySelector('[data-action="clear"]').click();
  });

  test('clicking digit buttons builds the expression and shows it', () => {
    document.querySelector('[data-value="1"]').click();
    document.querySelector('[data-value="+"]').click();
    document.querySelector('[data-value="1"]').click();

    const currentEl = document.getElementById('current');
    expect(currentEl.textContent).toBe('1+1');
  });

  test('clicking equals evaluates and updates the display', () => {
    document.querySelector('[data-value="1"]').click();
    document.querySelector('[data-value="+"]').click();
    document.querySelector('[data-value="1"]').click();
    document.querySelector('[data-action="equals"]').click();

    const currentEl = document.getElementById('current');
    const historyEl = document.getElementById('history');
    expect(currentEl.textContent).toBe('2');
    expect(historyEl.textContent).toBe('1+1 =');
  });
});