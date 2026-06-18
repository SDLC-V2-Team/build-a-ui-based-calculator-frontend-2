/**
 * Calculator logic (ADR-001).
 *
 * Implements a depth-1 toy calculator. Per ADR-001, calculation uses a
 * controlled evaluation of expressions built exclusively from UI button input.
 * Input is sanitized to digits, decimal points, and the four basic operators
 * before evaluation to mitigate the theoretical eval() risk noted in the ADR.
 */
(function () {
  'use strict';

  var currentEl = document.getElementById('current');
  var historyEl = document.getElementById('history');

  var expression = '';

  // Only these characters are ever allowed into the evaluated expression.
  var ALLOWED = /^[0-9+\-*/.() ]+$/;

  function render() {
    currentEl.textContent = expression === '' ? '0' : expression;
  }

  function clearAll() {
    expression = '';
    historyEl.textContent = '';
    render();
  }

  function deleteLast() {
    expression = expression.slice(0, -1);
    render();
  }

  function appendValue(value) {
    expression += value;
    render();
  }

  /**
   * Safely evaluate the current expression.
   * Returns the computed string result or 'Error' on invalid input.
   */
  function evaluate(expr) {
    if (!expr || !ALLOWED.test(expr)) {
      return 'Error';
    }
    try {
      // eslint-disable-next-line no-eval
      var result = eval(expr);
      if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
        return 'Error';
      }
      // Trim floating point noise.
      return String(Math.round((result + Number.EPSILON) * 1e10) / 1e10);
    } catch (e) {
      return 'Error';
    }
  }

  function computeResult() {
    if (expression === '') return;
    var result = evaluate(expression);
    historyEl.textContent = expression + ' =';
    expression = result === 'Error' ? '' : result;
    currentEl.textContent = result;
  }

  function handleButton(target) {
    var action = target.getAttribute('data-action');
    var value = target.getAttribute('data-value');

    if (action === 'clear') {
      clearAll();
    } else if (action === 'delete') {
      deleteLast();
    } else if (action === 'equals') {
      computeResult();
    } else if (value !== null) {
      appendValue(value);
    }
  }

  document.querySelector('.buttons').addEventListener('click', function (event) {
    var target = event.target;
    if (target.tagName === 'BUTTON') {
      handleButton(target);
    }
  });

  // Keyboard support for a better UX.
  document.addEventListener('keydown', function (event) {
    var key = event.key;
    if (/[0-9.]/.test(key)) {
      appendValue(key);
    } else if (['+', '-', '*', '/'].indexOf(key) !== -1) {
      appendValue(key);
    } else if (key === 'Enter' || key === '=') {
      event.preventDefault();
      computeResult();
    } else if (key === 'Backspace') {
      deleteLast();
    } else if (key === 'Escape') {
      clearAll();
    }
  });

  // Expose for potential testing.
  window.__calc = { evaluate: evaluate };

  render();
})();
