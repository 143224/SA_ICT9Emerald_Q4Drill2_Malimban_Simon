
const tempInput = document.getElementById('temp');
const humidityInput = document.getElementById('humidity');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const heatIndexDisplay = document.getElementById('heatIndexDisplay');
const riskLevel = document.getElementById('riskLevel');
const warningMsg = document.getElementById('warningMsg');

function calculateHeatIndex(temp, humidity) {
  let T = temp;
  let RH = humidity;
  
  let hi = -42.379 + 
           2.04901523 * T + 
           10.14333127 * RH - 
           0.22475541 * T * RH - 
           0.00683783 * T * T - 
           0.05481717 * RH * RH + 
           0.00122874 * T * T * RH + 
           0.00085282 * T * RH * RH - 
           0.00000199 * T * T * RH * RH;
  
  if (RH < 13 && T >= 80 && T <= 112) {
    let adjustment = ((13 - RH) / 4) * Math.sqrt((17 - Math.abs(T - 95)) / 17);
    hi = hi - adjustment;
  }
  
  if (RH > 85 && T >= 80 && T <= 87) {
    let adjustment = ((RH - 85) / 10) * ((87 - T) / 5);
    hi = hi + adjustment;
  }
  
  if (T < 80) {
    hi = T + (RH / 100) * 1.5;
    if (hi > T + 3) hi = T + 3;
  }
  
  hi = Math.round(hi * 10) / 10;
  
  if (hi < T && T >= 80) {
    hi = T + (RH - 40) * 0.1;
    if (hi < T) hi = T;
  }
  
  return hi;
}

function getRiskLevel(hi) {
  if (hi < 80) {
    return {
      level: "🟢 Low Risk",
      message: "Comfortable conditions. Stay hydrated if active."
    };
  } else if (hi >= 80 && hi <= 90) {
    return {
      level: "🟡 Caution",
      message: "Fatigue possible with prolonged exposure. Drink water!"
    };
  } else if (hi >= 91 && hi <= 103) {
    return {
      level: "🟠 Extreme Caution",
      message: "Heat cramps and exhaustion possible. Limit outdoor activity."
    };
  } else if (hi >= 104 && hi <= 124) {
    return {
      level: "🔴 DANGER",
      message: "Heat exhaustion likely. Stay indoors and hydrate!"
    };
  } else {
    return {
      level: "⚫ EXTREME DANGER",
      message: "LIFE-THREATENING! Avoid all outdoor activity. Seek AC immediately."
    };
  }
}

function updateHeatIndex() {
  let temp = parseFloat(tempInput.value);
  let humidity = parseFloat(humidityInput.value);
  
  if (isNaN(temp) || isNaN(humidity)) {
    heatIndexDisplay.textContent = '? °F';
    riskLevel.textContent = '⚠️ Invalid Input';
    warningMsg.textContent = 'Please enter numbers for temperature and humidity';
    return;
  }
  
  if (temp < -20 || temp > 140) {
    heatIndexDisplay.textContent = '? °F';
    riskLevel.textContent = '⚠️ Out of Range';
    warningMsg.textContent = 'Temperature should be between -20°F and 140°F';
    return;
  }
  
  if (humidity < 0 || humidity > 100) {
    heatIndexDisplay.textContent = '? °F';
    riskLevel.textContent = '⚠️ Invalid Humidity';
    warningMsg.textContent = 'Humidity must be between 0% and 100%';
    return;
  }
  
  let heatIndex = calculateHeatIndex(temp, humidity);
  
  heatIndexDisplay.textContent = heatIndex + ' °F';
  
  let risk = getRiskLevel(heatIndex);
  riskLevel.textContent = risk.level;
  warningMsg.textContent = risk.message;
  
  const resultBox = document.getElementById('resultBox');
  if (heatIndex >= 104) {
    resultBox.style.borderLeftColor = '#e74c3c';
    resultBox.style.background = '#ffe6e6';
  } else if (heatIndex >= 91) {
    resultBox.style.borderLeftColor = '#f39c12';
    resultBox.style.background = '#fff3e0';
  } else if (heatIndex >= 80) {
    resultBox.style.borderLeftColor = '#f1c40f';
    resultBox.style.background = '#fffde7';
  } else {
    resultBox.style.borderLeftColor = '#2ecc71';
    resultBox.style.background = '#e8f8f5';
  }
}

function resetValues() {
  tempInput.value = '90';
  humidityInput.value = '60';
  updateHeatIndex();
  
  const resultBox = document.getElementById('resultBox');
  resultBox.style.borderLeftColor = '#e67e22';
  resultBox.style.background = '#fdf2e9';
}

calculateBtn.addEventListener('click', updateHeatIndex);
resetBtn.addEventListener('click', resetValues);

tempInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    updateHeatIndex();
  }
});

humidityInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    updateHeatIndex();
  }
});

updateHeatIndex();