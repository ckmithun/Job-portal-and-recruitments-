function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function calculateRiskScore(data) {
  let score = -1.2;

  score += (700 - data.creditScore) * 0.004;
  score += data.age * 0.02;
  score += Math.max(0, 5 - data.tenure) * 0.2;
  score += data.balance > 0 ? 0.35 : -0.1;
  score += data.numProducts === 1 ? 0.7 : data.numProducts === 2 ? -0.2 : -0.4;
  score += data.hasCard === 0 ? 0.25 : 0;
  score += data.activeMember === 0 ? 0.8 : -0.4;

  if (data.geography === "Germany") score += 0.2;
  if (data.gender === "Female") score += 0.05;

  const balanceToSalary = data.salary > 0 ? data.balance / data.salary : 0;
  score += balanceToSalary > 2 ? 0.25 : 0;

  return sigmoid(score);
}

function getRiskLevel(prob) {
  if (prob < 0.3) return "Low";
  if (prob < 0.6) return "Medium";
  return "High";
}

function getColor(prob) {
  if (prob < 0.3) return "green";
  if (prob < 0.6) return "orange";
  return "red";
}

function calculateRisk() {
  const data = {
    creditScore: Number(document.getElementById("creditScore").value),
    age: Number(document.getElementById("age").value),
    tenure: Number(document.getElementById("tenure").value),
    balance: Number(document.getElementById("balance").value),
    numProducts: Number(document.getElementById("numProducts").value),
    salary: Number(document.getElementById("salary").value),
    geography: document.getElementById("geography").value,
    gender: document.getElementById("gender").value,
    hasCard: Number(document.getElementById("hasCard").value),
    activeMember: Number(document.getElementById("activeMember").value)
  };

  const prob = calculateRiskScore(data);
  const level = getRiskLevel(prob);

  document.getElementById("riskScore").innerText = `Churn Probability: ${(prob * 100).toFixed(2)}%`;
  document.getElementById("riskLevel").innerText = `Risk Level: ${level}`;

  const bar = document.getElementById("riskBar");
  bar.style.width = `${prob * 100}%`;
  bar.style.background = getColor(prob);

  const drivers = [
    `Active Member: ${data.activeMember ? "Protective" : "Risk-increasing"}`,
    `Number of Products: ${data.numProducts}`,
    `Tenure: ${data.tenure} years`,
    `Credit Score: ${data.creditScore}`,
    `Balance-to-Salary Ratio: ${(data.balance / Math.max(data.salary, 1)).toFixed(2)}`
  ];

  const list = document.getElementById("drivers");
  list.innerHTML = "";
  drivers.forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    list.appendChild(li);
  });
}

function simulateScenario() {
  const activeMember = Number(document.getElementById("activeMember").value);
  const numProducts = Number(document.getElementById("numProducts").value);

  const original = document.getElementById("riskScore").innerText;

  document.getElementById("activeMember").value = activeMember === 1 ? 0 : 1;
  document.getElementById("numProducts").value = numProducts < 3 ? numProducts + 1 : numProducts;

  calculateRisk();

  document.getElementById("scenarioResult").innerText =
    "Scenario applied: active status improved and/or products increased.";

  setTimeout(() => {
    document.getElementById("activeMember").value = activeMember;
    document.getElementById("numProducts").value = numProducts;
    calculateRisk();
    document.getElementById("scenarioResult").innerText = "Scenario reset to original values.";
  }, 2000);
}

calculateRisk();