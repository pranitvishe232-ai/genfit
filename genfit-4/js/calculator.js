// GenFit — Calculator JS

function showCalc(id, btn) {
  document.querySelectorAll('.calc-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById('calc-' + id).classList.remove('hidden');

  if (btn) {
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }
}

// ---- BMI CALCULATOR ----
function calculateBMI() {
  const height = parseFloat(document.getElementById('bmi-height').value);
  const weight = parseFloat(document.getElementById('bmi-weight').value);

  if (!height || !weight || height < 100 || weight < 20) {
    alert('Please enter valid height and weight values.'); return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  let category, desc, indicatorPos;

  if (bmi < 18.5) {
    category = 'Underweight'; desc = 'You may need to increase calorie intake. Focus on nutrient-dense foods and strength training.';
    indicatorPos = Math.max(2, (bmi / 18.5) * 20);
  } else if (bmi < 25) {
    category = 'Normal Weight'; desc = 'Great! Maintain your healthy weight with balanced nutrition and regular exercise.';
    indicatorPos = 20 + ((bmi - 18.5) / 6.5) * 25;
  } else if (bmi < 30) {
    category = 'Overweight'; desc = 'Consider a moderate calorie deficit and increased cardio. Our shred program can help.';
    indicatorPos = 45 + ((bmi - 25) / 5) * 30;
  } else {
    category = 'Obese'; desc = 'Consult a healthcare provider. Start with low-impact exercise and a structured nutrition plan.';
    indicatorPos = Math.min(96, 75 + ((bmi - 30) / 10) * 22);
  }

  document.getElementById('bmi-value').textContent = bmi;
  document.getElementById('bmi-category').textContent = category;
  document.getElementById('bmi-desc').textContent = desc;
  document.getElementById('scale-indicator').style.left = indicatorPos + '%';

  const result = document.getElementById('bmi-result');
  result.style.display = 'block';
  result.style.animation = 'fadeUp 0.4s ease';
}

// ---- CALORIE CALCULATOR (Mifflin-St Jeor) ----
function calculateCalories() {
  const age = parseFloat(document.getElementById('cal-age').value);
  const gender = document.getElementById('cal-gender').value;
  const height = parseFloat(document.getElementById('cal-height').value);
  const weight = parseFloat(document.getElementById('cal-weight').value);
  const activity = parseFloat(document.getElementById('cal-activity').value);

  if (!age || !height || !weight) { alert('Please fill in all fields.'); return; }

  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const tdee = Math.round(bmr * activity);
  document.getElementById('tdee-value').textContent = tdee;
  document.getElementById('cut-val').textContent = (tdee - 400) + ' kcal';
  document.getElementById('maint-val').textContent = tdee + ' kcal';
  document.getElementById('bulk-val').textContent = (tdee + 350) + ' kcal';

  const result = document.getElementById('cal-result');
  result.style.display = 'block';
  result.style.animation = 'fadeUp 0.4s ease';
}

// ---- BODY FAT (US Navy Method) ----
function toggleWaistHip() {
  const gender = document.getElementById('bf-gender').value;
  document.getElementById('hip-group').style.display = gender === 'female' ? 'block' : 'none';
}

function calculateBodyFat() {
  const gender = document.getElementById('bf-gender').value;
  const height = parseFloat(document.getElementById('bf-height').value);
  const neck = parseFloat(document.getElementById('bf-neck').value);
  const waist = parseFloat(document.getElementById('bf-waist').value);
  const hip = parseFloat(document.getElementById('bf-hip').value) || 0;

  if (!height || !neck || !waist) { alert('Please fill in all required fields.'); return; }
  if (gender === 'female' && !hip) { alert('Please enter hip circumference for female estimate.'); return; }

  let bf;
  if (gender === 'male') {
    bf = (495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450).toFixed(1);
  } else {
    bf = (495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450).toFixed(1);
  }

  let category, desc;
  if (gender === 'male') {
    if (bf < 6) { category = 'Essential Fat'; desc = 'Extremely lean. Athletes should aim for 6–13% for peak performance.'; }
    else if (bf < 14) { category = 'Athletic'; desc = 'Excellent body composition. You\'re in elite fitness territory.'; }
    else if (bf < 18) { category = 'Fitness'; desc = 'Great shape with good muscle definition. Keep up the great work!'; }
    else if (bf < 25) { category = 'Average'; desc = 'Healthy range. A clean diet and consistent training can get you to fitness level.'; }
    else { category = 'Above Average'; desc = 'Consider a structured fat-loss program and calorie deficit nutrition plan.'; }
  } else {
    if (bf < 14) { category = 'Essential Fat'; desc = 'Very lean. Female athletes typically maintain 14–20%.'; }
    else if (bf < 21) { category = 'Athletic'; desc = 'Exceptional body composition. You\'re in elite female athlete range.'; }
    else if (bf < 25) { category = 'Fitness'; desc = 'Great shape with visible muscle tone. Excellent work!'; }
    else if (bf < 32) { category = 'Average'; desc = 'Healthy and normal range. Balanced nutrition can help you reach fitness level.'; }
    else { category = 'Above Average'; desc = 'A structured training and nutrition program can help you reach your goals.'; }
  }

  document.getElementById('bf-value').textContent = bf + '%';
  document.getElementById('bf-category').textContent = category;
  document.getElementById('bf-desc').textContent = desc;

  const result = document.getElementById('bf-result');
  result.style.display = 'block';
  result.style.animation = 'fadeUp 0.4s ease';
}
