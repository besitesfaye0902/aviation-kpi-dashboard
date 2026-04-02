let hoursChart, otpChart;

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
    } else {
        alert("Wrong login");
    }
}

function getData() {
    return JSON.parse(localStorage.getItem("kpiData")) || [];
}

function saveData(data) {
    localStorage.setItem("kpiData", JSON.stringify(data));
}

function addKPI() {
    let data = getData();

    let entry = {
        date: date.value,
        hours: +hours.value,
        otp: +otp.value,
        fuel: +fuel.value,
        delay: +delay.value,
        util: +util.value
    };

    data.push(entry);
    saveData(data);

    displayTable();
    updateCharts();
}

function deleteRow(index) {
    let data = getData();
    data.splice(index, 1);
    saveData(data);
    displayTable();
    updateCharts();
}

function displayTable() {
    let data = getData();
    tableBody.innerHTML = "";

    data.forEach((d, i) => {
        tableBody.innerHTML += `
        <tr>
            <td>${d.date}</td>
            <td>${d.hours}</td>
            <td>${d.otp}</td>
            <td>${d.fuel}</td>
            <td>${d.delay}</td>
            <td>${d.util}</td>
            <td><button onclick="deleteRow(${i})">Delete</button></td>
        </tr>`;
    });
}

function updateCharts() {
    let data = getData();

    let labels = data.map(d => d.date);
    let hoursData = data.map(d => d.hours);
    let otpData = data.map(d => d.otp);

    if (hoursChart) hoursChart.destroy();
    if (otpChart) otpChart.destroy();

    hoursChart = new Chart(document.getElementById("hoursChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{ label: "Flight Hours", data: hoursData }]
        }
    });

    otpChart = new Chart(document.getElementById("otpChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{ label: "On-Time %", data: otpData }]
        }
    });
}

function exportCSV() {
    let data = getData();
    let csv = "Date,Hours,OTP,Fuel,Delay,Util\n";

    data.forEach(d => {
        csv += `${d.date},${d.hours},${d.otp},${d.fuel},${d.delay},${d.util}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "aviation_kpi.csv";
    a.click();
}

window.onload = () => {
    displayTable();
    updateCharts();
};
