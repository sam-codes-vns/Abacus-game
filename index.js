const RODS = [
    { label: 'Ten-K', place: 10000 },
    { label: 'Thou', place: 1000 },
    { label: 'Hund', place: 100 },
    { label: 'Tens', place: 10 },
    { label: 'Units', place: 1 },
  ];

let target = 0;
let beads = [0, 0, 0, 0, 0]; // index 0 = Ten Thousands, index 4 = Units

function generateTarget() {
    // Random number 1 to 99999
    target = Math.floor(Math.random() * 99999) + 1;
    beads = [0, 0, 0, 0, 0];
    document.getElementById('targetDisplay').textContent = target.toLocaleString();
    renderAllRods();
    updateDisplay();
}

function renderAllRods() {
    RODS.forEach((_, i) => renderRod(i));
}

function renderRod(i) {
    const shaft = document.getElementById(`shaft-${i}`);
    if (!shaft) return;
    const count = beads[i];
    const total = 9;
    let html = '<div class="rod-line"></div>';
    // Inactive beads on top, active beads on bottom (fills from bottom up)
    for (let b = 0; b < total - count; b++) {
        html += `<div class="bead inactive"></div>`;
    }
    for (let b = 0; b < count; b++) {
        html += `<div class="bead active"></div>`;
    }
    shaft.innerHTML = html;
    document.getElementById(`count-${i}`).textContent = count;
}

function addBead(i) {
    beads[i]++;
    if (beads[i] > 9) {
        beads[i] = 0;
      if (i > 0) addBead(i - 1); // carry over to next higher place
    }
    renderAllRods();
    updateDisplay();
}

function removeBead(i) {
    if (beads[i] > 0) {
        beads[i]--;
        renderRod(i);
        updateDisplay();
    }
}

function getCurrentValue() {
    return beads.reduce((sum, b, i) => sum + b * RODS[i].place, 0);
}

function updateDisplay() {
    const val = getCurrentValue();
    const curr = document.getElementById('currentDisplay');
    const status = document.getElementById('statusBox');
    curr.textContent = val.toLocaleString();

    if (target > 0 && val === target) {
        curr.classList.add('matched');
        status.textContent = '🎉 You matched the number!';
        status.className = 'status-box success';
    } else {
        curr.classList.remove('matched');
        status.textContent = 'Keep adjusting the beads.';
        status.className = 'status-box idle';
    }
}

function buildRods() {
    const container = document.getElementById('rodsContainer');
    container.innerHTML = '';
    RODS.forEach((rod, i) => {
        const col = document.createElement('div');
        col.className = 'rod-col';
        col.innerHTML = `
        <div class="place-label">${rod.label}</div>
        <div class="rod-shaft" id="shaft-${i}"></div>
        <div class="rod-count" id="count-${i}">0</div>
        <div class="rod-controls">
            <button class="btn-bead" onclick="addBead(${i})">+</button>
            <button class="btn-bead" onclick="removeBead(${i})">−</button>
        </div>
        `;
        container.appendChild(col);
    });
    renderAllRods();
}

document.getElementById('newBtn').addEventListener('click', generateTarget);

buildRods();
generateTarget();