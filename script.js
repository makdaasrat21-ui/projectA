// Simple mock data for NGMEP web dashboard
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Populate KPI
document.getElementById('kpi').textContent = `${randomInt(800, 1200)} t/day`;

// Populate alerts
const alerts = [];
if (Math.random() < 0.3) alerts.push('⚠️ High water level at Pit B');
if (alerts.length === 0) alerts.push('✅ All systems normal');
const alertsEl = document.getElementById('alerts');
alertsEl.innerHTML = alerts.map(a => `<li>${a}</li>`).join('');

// Populate recent events
const events = [
    'Drill #12 completed',
    'Load‑out truck #7 serviced',
    'Sensor calibration at Zone 3',
    'Data sync with cloud completed'
];
const eventsEl = document.getElementById('events');
eventsEl.innerHTML = events.map(e => `<li>• ${e}</li>`).join('');

// Simple site map placeholder (draw a rectangle)
const canvas = document.getElementById('siteMap');
if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#004e92';
    ctx.fillRect(50, 40, 300, 150);
    ctx.fillStyle = '#fff';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText('Mining Site', 180, 120);
}
