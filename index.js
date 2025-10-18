const weightEl = document.getElementById('weight');
const heightEl = document.getElementById('height');
const calcBtn = document.getElementById('calcBtn');
const resetBtn = document.getElementById('resetBtn');
const output = document.getElementById('output');
const bmiVal = document.getElementById('bmiVal');
const bmiCat = document.getElementById('bmiCat');
const meterFill = document.getElementById('meterFill');
const unitSelect = document.getElementById('unit');

function calculateBMI() {
  const unit = unitSelect.value;
  let weight = parseFloat(weightEl.value);
  let height = parseFloat(heightEl.value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert('Please enter valid positive numbers for weight and height.');
    return;
  }

  let bmi;
  if (unit === 'metric') {
    const h_m = height / 100;
    bmi = weight / (h_m * h_m);
  } else {
    bmi = (703 * weight) / (height * height);
  }

  bmi = Math.round(bmi * 10) / 10;
  const category = bmiCategory(bmi);
  showResult(bmi, category);
}

function bmiCategory(bmi) {
  if (bmi < 16) return {text: 'Severe Thinness', color: '#ef4444', pct: 2};
  if (bmi < 17) return {text: 'Moderate Thinness', color: '#f97316', pct: 6};
  if (bmi < 18.5) return {text: 'Mild Thinness', color: '#f59e0b', pct: 12};
  if (bmi < 25) return {text: 'Normal', color: '#10b981', pct: 50};
  if (bmi < 30) return {text: 'Overweight', color: '#f59e0b', pct: 75};
  if (bmi < 35) return {text: 'Obese Class I', color: '#f97316', pct: 88};
  if (bmi < 40) return {text: 'Obese Class II', color: '#ef4444', pct: 95};
  return {text: 'Obese Class III', color: '#7f1d1d', pct: 100};
}

function showResult(bmi, category) {
  bmiVal.textContent = bmi;
  bmiCat.textContent = category.text;
  output.hidden = false;
  bmiVal.style.color = category.color;
  bmiCat.style.color = category.color;
  meterFill.style.width = category.pct + '%';
  meterFill.style.background = 'linear-gradient(90deg,' + category.color + ', #06b6d4)';
}

calcBtn.addEventListener('click', calculateBMI);
resetBtn.addEventListener('click', () => {
  weightEl.value = '';
  heightEl.value = '';
  output.hidden = true;
  meterFill.style.width = '0%';
});
[weightEl, heightEl].forEach(el => el.addEventListener('keydown', e => {
  if (e.key === 'Enter') calculateBMI();
}));
unitSelect.addEventListener('change', () => {
  if (unitSelect.value === 'metric') {
    weightEl.placeholder = 'e.g. 72.5';
    heightEl.placeholder = 'e.g. 175';
  } else {
    weightEl.placeholder = 'e.g. 160 (lb)';
    heightEl.placeholder = 'e.g. 69 (in)';
  }
});
