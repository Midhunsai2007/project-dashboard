// script.js — IntelliShut full working demo

document.addEventListener("DOMContentLoaded", () => {
  const loginPage = document.getElementById("loginPage");
  const dashboardPage = document.getElementById("dashboardPage");

  const loginForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");

  const todayLabel = document.getElementById("todayLabel");
  const presentList = document.getElementById("presentList");
  const absentList = document.getElementById("absentList");
  const refreshBtn = document.getElementById("refreshBtn");

  const historyDate = document.getElementById("historyDate");
  const historyLabel = document.getElementById("historyLabel");
  const historyPresent = document.getElementById("historyPresent");
  const historyAbsent = document.getElementById("historyAbsent");
  const showHistoryBtn = document.getElementById("showHistory");

  const powerTableBody = document.getElementById("powerTableBody");

  // ============ DEMO DATA ============
  const students = [
    "Alice Johnson", "Bob Kumar", "Chitra R", "Deepak Patel",
    "Esha Nair", "Faiz Khan", "Gina Mathew", "Hemanth S"
  ];
  const attendance = {
    "2025-10-20": ["Alice Johnson", "Bob Kumar", "Esha Nair", "Gina Mathew"],
    "2025-10-19": ["Bob Kumar", "Deepak Patel", "Esha Nair", "Hemanth S"],
    "2025-10-18": ["Alice Johnson", "Faiz Khan", "Chitra R", "Deepak Patel"]
  };
  const powerLogs = {
    "2025-10-20": { offHours: 1.0 },
    "2025-10-19": { offHours: 0.5 },
    "2025-10-18": { offHours: 2.0 }
  };

  // ============ LOGIN ============
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("userid").value.trim();
    const pw = document.getElementById("password").value.trim();

    if (id === "faculty01" && pw === "intellishut") {
      localStorage.setItem("faculty", id);
      showDashboard();
    } else {
      alert("Invalid credentials. Use faculty01 / intellishut");
    }
  });

  function showDashboard() {
    loginPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");
    document.getElementById("userBadge").textContent = localStorage.getItem("faculty");

    const today = new Date().toISOString().slice(0, 10);
    todayLabel.textContent = today;
    loadAttendance(today);
    loadPowerSaved();
  }

  // ============ LOGOUT ============
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("faculty");
    dashboardPage.classList.add("hidden");
    loginPage.classList.remove("hidden");
  });

  // ============ ATTENDANCE ============
  refreshBtn.addEventListener("click", () => {
    const today = new Date().toISOString().slice(0, 10);
    loadAttendance(today);
  });

  function loadAttendance(date) {
    const present = attendance[date] || [];
    const absent = students.filter(s => !present.includes(s));

    presentList.innerHTML = present.map(n => `<li>${n}</li>`).join("");
    absentList.innerHTML = absent.map(n => `<li>${n}</li>`).join("");
  }

  // ============ HISTORY ============
  showHistoryBtn.addEventListener("click", () => {
    const date = historyDate.value;
    if (!date) {
      alert("Please select a date!");
      return;
    }
    const present = attendance[date] || [];
    const absent = students.filter(s => !present.includes(s));

    historyLabel.textContent = date;
    historyPresent.innerHTML = present.map(n => `<li>${n}</li>`).join("");
    historyAbsent.innerHTML = absent.map(n => `<li>${n}</li>`).join("");
  });

  // ============ POWER SAVED ============
  function loadPowerSaved() {
    const workingHours = 7;
    const baselineWatts = 500;
    const rupeePerKWh = 10;

    powerTableBody.innerHTML = "";

    Object.keys(powerLogs).sort((a, b) => b.localeCompare(a)).forEach(date => {
      const off = powerLogs[date].offHours;
      const pct = (off / workingHours) * 100;
      const kwh = (off * baselineWatts) / 1000;
      const cost = kwh * rupeePerKWh;

      powerTableBody.innerHTML += `
        <tr>
          <td>${date}</td>
          <td>${off.toFixed(1)}h</td>
          <td>${pct.toFixed(1)}%</td>
          <td>${kwh.toFixed(2)} kWh</td>
          <td>₹${cost.toFixed(2)}</td>
        </tr>
      `;
    });
  }

  // ============ NAVIGATION ============
  document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".sidebar a").forEach(a => a.classList.remove("active"));
      link.classList.add("active");

      const view = link.dataset.view;
      document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
      document.getElementById(`view-${view}`).classList.remove("hidden");
    });
  });

  // ============ AUTO-LOGIN CHECK ============
  if (localStorage.getItem("faculty")) {
    showDashboard();
  }
});

