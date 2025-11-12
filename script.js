// Ambil elemen
const threatCountEl = document.getElementById("threat-count");
const activeAttacksEl = document.getElementById("active-attacks");
const riskLevelEl = document.getElementById("risk-level");
const systemStatusEl = document.getElementById("system-status");
const logsTableBody = document.querySelector("#logsTable tbody");
const attacksChartCtx = document
  .getElementById("attacksChart")
  .getContext("2d");
const locationChartCtx = document
  .getElementById("locationChart")
  .getContext("2d");
const clockEl = document.getElementById("realtime-clock");

// Data simulasi
const attackTypes = [
  "SQL Injection",
  "DDoS",
  "Brute Force",
  "XSS",
  "Port Scan",
];
const locations = ["AS", "EU", "NA", "SA", "AF", "OC"];
const riskColors = { High: "#ff4d4d", Medium: "#ffa500", Low: "#51cf66" };

// Function: Generate IP acak
function generateRandomIP() {
  return Array(4)
    .fill(0)
    .map(() => Math.floor(Math.random() * 255))
    .join(".");
}

// Function: Generate data serangan
function generateRandomThreats() {
  const threats = [];
  const count = Math.floor(Math.random() * 10) + 5; // 5-14 ancaman
  for (let i = 0; i < count; i++) {
    const now = new Date();
    const timeOffset = Math.floor(Math.random() * 60);
    const timeStr = new Date(
      now.getTime() - timeOffset * 60000
    ).toLocaleTimeString();

    threats.push({
      time: timeStr,
      ip: generateRandomIP(),
      type: attackTypes[Math.floor(Math.random() * attackTypes.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      risk:
        Math.random() > 0.7 ? "High" : Math.random() > 0.4 ? "Medium" : "Low",
    });
  }
  return threats;
}

// Update Clock
function updateClock() {
  const now = new Date();
  clockEl.innerText = now.toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();

// Data untuk grafik
let hourlyAttacks = Array(24)
  .fill(0)
  .map(() => Math.floor(Math.random() * 15));
let locationData = {
  AS: 0,
  EU: 0,
  NA: 0,
  SA: 0,
  AF: 0,
  OC: 0,
};

// Grafik Utama: Serangan per Jam
let attacksChart = new Chart(attacksChartCtx, {
  type: "bar",
  data: {
    labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    datasets: [
      {
        label: "Jumlah Serangan",
        data: hourlyAttacks,
        backgroundColor: "rgba(255, 77, 77, 0.6)",
        borderColor: "#ff4d4d",
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(255,255,255,0.1)" },
        ticks: { color: "#ccc" },
      },
      x: {
        grid: { display: false },
        ticks: { color: "#ccc", font: { size: 10 } },
      },
    },
  },
});

// Grafik Lokasi
let locationChart = new Chart(locationChartCtx, {
  type: "doughnut",
  data: {
    labels: [
      "Asia",
      "Eropa",
      "Amerika Utara",
      "Amerika Selatan",
      "Afrika",
      "Oseania",
    ],
    datasets: [
      {
        data: [10, 10, 10, 10, 10, 10],
        backgroundColor: [
          "#ff4d4d",
          "#ffa500",
          "#ffcc00",
          "#4ecdc4",
          "#51cf66",
          "#bb9af7",
        ],
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#e0e0e0" } },
    },
  },
});

// Update Dashboard
function updateDashboard() {
  const threats = generateRandomThreats();

  // Statistik
  threatCountEl.textContent = threats.length;
  activeAttacksEl.textContent = Math.floor(Math.random() * 5);

  const highRiskCount = threats.filter((t) => t.risk === "High").length;
  riskLevelEl.textContent =
    highRiskCount > 2 ? "Tinggi" : highRiskCount > 0 ? "Sedang" : "Rendah";
  riskLevelEl.style.color =
    highRiskCount > 2
      ? riskColors.High
      : highRiskCount > 0
      ? riskColors.Medium
      : riskColors.Low;

  systemStatusEl.textContent = highRiskCount > 0 ? "Peringatan" : "Aman";
  systemStatusEl.style.color = highRiskCount > 0 ? "#ffa500" : "#51cf66";

  // Update Log Table
  logsTableBody.innerHTML = "";
  threats.forEach((t) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.time}</td>
      <td>${t.ip}</td>
      <td>${t.type}</td>
      <td>${t.location}</td>
      <td class="risk-${t.risk.toLowerCase()}">${t.risk}</td>
    `;
    logsTableBody.appendChild(row);
  });

  // Update grafik
  hourlyAttacks.pop();
  hourlyAttacks.unshift(threats.length);
  attacksChart.data.datasets[0].data = hourlyAttacks;
  attacksChart.update();

  // Update lokasi
  const locKey = threats[0]?.location || "AS";
  locationData[locKey] = (locationData[locKey] || 0) + 1;
  const locValues = Object.values(locationData);
  locationChart.data.datasets[0].data = locValues;
  locationChart.update();
}

// Update setiap 30 detik
setInterval(updateDashboard, 30000);
updateDashboard(); // Inisialisasi
