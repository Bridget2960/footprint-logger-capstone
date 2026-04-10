// Load data from LocalStorage on startup
let logs = JSON.parse(localStorage.getItem('footprintLogs')) || [];
let currentUser = localStorage.getItem('footprintUser') || "";

function saveUser() {
    const name = document.getElementById('username').value;
    if (!name) return alert("Enter a name!");
    localStorage.setItem('footprintUser', name);
    displayUser(name);
}

function displayUser(name) {
    document.getElementById('welcome-msg').innerText = `Tracking for: ${name}`;
}

function addLog() {
    const activitySelect = document.getElementById('activity-type');
    const co2Value = parseFloat(activitySelect.value);
    const activityName = activitySelect.options[activitySelect.selectedIndex].text;

    const entry = {
        name: activityName,
        value: co2Value,
        date: new Date().toLocaleTimeString()
    };

    logs.push(entry);
    localStorage.setItem('footprintLogs', JSON.stringify(logs));
    updateUI();
}

function updateUI() {
    const list = document.getElementById('history-list');
    const totalSpan = document.getElementById('total-co2');
    const tipPara = document.getElementById('tips');
    
    list.innerHTML = "";
    let total = 0;

    logs.forEach(log => {
        total += log.value;
        const li = document.createElement('li');
        li.innerText = `${log.date}: ${log.name} (+${log.value}kg)`;
        list.appendChild(li);
    });

    totalSpan.innerText = total.toFixed(2);

    // Insight Engine Logic
    if (total > 5) {
        tipPara.innerText = "💡 Tip: Your emissions are climbing! Consider walking today.";
    } else if (total > 0) {
        tipPara.innerText = "🌿 Great start! You are keeping your footprint small.";
    }
}

function resetData() {
    localStorage.clear();
    location.reload();
}

// Initial Run
if (currentUser) displayUser(currentUser);
updateUI();