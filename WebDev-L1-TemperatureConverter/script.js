const input = document.getElementById('value');
const unitSelect = document.getElementById('unit');
const button = document.getElementById('convert');
const errorBox = document.getElementById('error');
const resultBox = document.getElementById('result');

const ABSOLUTE_ZERO_C = -273.15;
const names = { C: 'Celsius (°C)', F: 'Fahrenheit (°F)', K: 'Kelvin (K)' };

function toCelsius(value, unit) {
  if (unit === 'F') return (value - 32) * 5 / 9;
  if (unit === 'K') return value - 273.15;
  return value;
}

function fromCelsius(celsius, unit) {
  if (unit === 'F') return celsius * 9 / 5 + 32;
  if (unit === 'K') return celsius + 273.15;
  return celsius;
}

function showError(message) {
  errorBox.textContent = message;
  resultBox.innerHTML = '';
}

function convert() {
  errorBox.textContent = '';
  const raw = input.value.trim();

  // Validation: reject empty and non-numeric input
  if (raw === '') return showError('Enter a temperature to convert.');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(raw)) {
    return showError('Enter a number only, such as 25 or -3.5.');
  }

  const value = parseFloat(raw);
  const unit = unitSelect.value;
  const celsius = toCelsius(value, unit);

  // Edge case: below absolute zero
  if (celsius < ABSOLUTE_ZERO_C - 1e-9) {
    return showError('That is below absolute zero (-273.15 °C). Enter a higher value.');
  }

  // Show all three units at once
  resultBox.innerHTML = ['C', 'F', 'K'].map(u => {
    const out = fromCelsius(celsius, u);
    return `<div><span>${names[u]}</span><strong>${out.toFixed(2)}</strong></div>`;
  }).join('');
}

button.addEventListener('click', convert);
input.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); });
