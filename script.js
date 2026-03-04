// ===== Initial Data =====
let data = [
    { label: "January", value: 50 },
    { label: "February", value: 75 },
    { label: "March", value: 30 },
    { label: "April", value: 90 },
    { label: "May", value: 60 }
];


// ===== Render Chart =====
function renderChart(data) {

    const container = document.getElementById("chart-container");
    container.innerHTML = "";

    const maxValue = Math.max(...data.map(d => d.value));
    const containerHeight = container.clientHeight;

    data.forEach(item => {

        const barWrapper = document.createElement("div");
        barWrapper.className = "bar-wrapper";

        const bar = document.createElement("div");
        bar.className = "bar";

        const height = (item.value / maxValue) * containerHeight * 0.8;
        bar.style.height = height + "px";

        // Value on top
        const value = document.createElement("div");
        value.className = "value";
        value.innerText = item.value;

        // Label bottom
        const label = document.createElement("div");
        label.className = "label";
        label.innerText = item.label;

        bar.appendChild(value);
        barWrapper.appendChild(bar);
        barWrapper.appendChild(label);

        // Tooltip
        bar.title = `${item.label}: ${item.value}`;

        container.appendChild(barWrapper);
    });
}


// ===== Update Data =====
function updateData() {
    data = data.map(item => ({
        label: item.label,
        value: Math.floor(Math.random() * 100) + 10
    }));

    renderChart(data);
}


// ===== Add Data =====
function addData() {
    const newMonth = "Month " + (data.length + 1);

    data.push({
        label: newMonth,
        value: Math.floor(Math.random() * 100) + 10
    });

    renderChart(data);
}


// ===== Start =====
renderChart(data);