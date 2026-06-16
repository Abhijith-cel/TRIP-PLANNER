/* ==========================================================================
   WEEKEND PLANNER APPLICATION LOGIC
   ========================================================================== */

// --- 1. ACTIVITIES DATABASE ---
const activitiesDatabase = {
    cozy: [
        { id: 'c1', title: 'Warm Latte & Reading', cost: 8, duration: 1.5, energy: 'Low', icon: 'fa-mug-hot', desc: 'Enjoy a freshly brewed specialty latte while reading at a quiet local cafe.' },
        { id: 'c2', title: 'Cozy Gaming Session', cost: 0, duration: 3, energy: 'Low', icon: 'fa-gamepad', desc: 'Set up warm ambient lights and sink into a new immersive indie adventure game.' },
        { id: 'c3', title: 'Board Games & Vinyls', cost: 15, duration: 2.5, energy: 'Low', icon: 'fa-music', desc: 'Spin vintage jazz records while playing tabletop games with close friends.' },
        { id: 'c4', title: 'Luxury Home Spa Night', cost: 25, duration: 2, energy: 'Low', icon: 'fa-spa', desc: 'Relax with a warm bath, hydrating face masks, essential oils, and herbal tea.' },
        { id: 'c5', title: 'Stargazing Picnic', cost: 12, duration: 2, energy: 'Low', icon: 'fa-campground', desc: 'Lay out a thick blanket in the garden with hot cocoa under clear night skies.' }
    ],
    adventure: [
        { id: 'a1', title: 'Scenic Trail Hike', cost: 0, duration: 4, energy: 'High', icon: 'fa-compass', desc: 'Explore the mountain ridge trail with sweeping panoramic valley views.' },
        { id: 'a2', title: 'Kayak River Tour', cost: 45, duration: 3, energy: 'High', icon: 'fa-water', desc: 'Paddle down the winding canyon river with a local small-group guide.' },
        { id: 'a3', title: 'Mountain Biking Path', cost: 35, duration: 2.5, energy: 'High', icon: 'fa-bicycle', desc: 'Rent a dual-suspension trail bike and ride the deep forest paths.' },
        { id: 'a4', title: 'Campsite Campfire', cost: 20, duration: 4, energy: 'Medium', icon: 'fa-campground', desc: 'Set up camp under the canopy, roast marshmallows, and share stories.' },
        { id: 'a5', title: 'Wildlife Photography', cost: 0, duration: 2, energy: 'Medium', icon: 'fa-camera', desc: 'Rise early to capture local birds and scenic fauna in the wetlands.' }
    ],
    creative: [
        { id: 'cr1', title: 'Pottery Wheel Class', cost: 50, duration: 2.5, energy: 'Medium', icon: 'fa-palette', desc: 'Learn to shape wet clay on a spinning wheel and fire your custom vase.' },
        { id: 'cr2', title: 'Watercolor Painting', cost: 10, duration: 2, energy: 'Low', icon: 'fa-palette', desc: 'Find a quiet corner in the botanical gardens and paint the landscape.' },
        { id: 'cr3', title: 'Code an HTML5 Game', cost: 0, duration: 4, energy: 'Medium', icon: 'fa-code', desc: 'Code a fun retro arcade minigame using canvas rendering and custom physics.' },
        { id: 'cr4', title: 'Street Photography Walk', cost: 0, duration: 2, energy: 'Medium', icon: 'fa-camera', desc: 'Capture candid human elements and geometry in the city center.' },
        { id: 'cr5', title: 'DIY Terrarium Lab', cost: 30, duration: 1.5, energy: 'Low', icon: 'fa-leaf', desc: 'Design a miniature glass terrarium with colorful layers of sand and succulents.' }
    ],
    city: [
        { id: 'ct1', title: 'Rooftop Cocktail Lounge', cost: 40, duration: 2, energy: 'Low', icon: 'fa-glass-martini-alt', desc: 'Sip custom botanical cocktails with panoramic views of neon skyscrapers.' },
        { id: 'ct2', title: 'Underground Jazz Club', cost: 25, duration: 3, energy: 'Low', icon: 'fa-music', desc: 'Relax in a dim neon-lit basement listening to a live saxophone quartet.' },
        { id: 'ct3', title: 'Arcade & Laser Tag Arena', cost: 30, duration: 2, energy: 'High', icon: 'fa-gamepad', desc: 'Play vintage arcade machines and participate in an energetic team battle.' },
        { id: 'ct4', title: 'Gourmet Night Market', cost: 35, duration: 2.5, energy: 'Medium', icon: 'fa-utensils', desc: 'Stroll through bustling open stalls trying specialized fusion appetizers.' },
        { id: 'ct5', title: 'Museum Night Walk', cost: 18, duration: 2, energy: 'Medium', icon: 'fa-monument', desc: 'Stroll through the modern art museum during their evening exhibition.' }
    ]
};

// --- 2. APPLICATION STATE ---
let selectedVibe = 'cozy';
let plannedActivities = {
    'Friday-Night': null,
    'Saturday-Morning': null,
    'Saturday-Afternoon': null,
    'Saturday-Night': null,
    'Sunday-Morning': null,
    'Sunday-Afternoon': null,
    'Sunday-Night': null
};
let maxBudget = 300;
let activeDraggingActivity = null;
let currentModalActivity = null;

// --- 3. DOM ELEMENTS ---
const activityDeck = document.getElementById('activity-deck');
const vibeCards = document.querySelectorAll('.vibes-grid-card');
const currentVibeNameDisplay = document.getElementById('current-vibe-name');
const maxBudgetSlider = document.getElementById('slider-budget');
const maxBudgetLabel = document.getElementById('label-max-budget');
const budgetProgressFill = document.getElementById('budget-progress-fill');
const budgetWarningText = document.getElementById('budget-warning-text');
const toggle3DButton = document.getElementById('toggle-3d');
const clearPlanButton = document.getElementById('btn-clear');
const board3DContainer = document.getElementById('board-3d-container');

// Metric DOM Labels
const valBudgetLabel = document.getElementById('val-budget');
const valTimeLabel = document.getElementById('val-time');
const valEnergyLabel = document.getElementById('val-energy');

// Modals
const slotModal = document.getElementById('slot-modal');
const closeSlotModal = document.getElementById('close-slot-modal');
const modalActivityTitle = document.getElementById('modal-activity-title');
const slotSelectors = document.querySelectorAll('.btn-slot-select');

const customModal = document.getElementById('custom-modal');
const openCustomModalBtn = document.getElementById('btn-custom');
const closeCustomModal = document.getElementById('close-custom-modal');
const cancelCustomBtn = document.getElementById('btn-cancel-custom');
const customActivityForm = document.getElementById('custom-activity-form');

const exportModal = document.getElementById('export-modal');
const openExportModalBtn = document.getElementById('btn-export');
const closeExportModal = document.getElementById('close-export-modal');
const summaryTextBox = document.getElementById('summary-text-box');
const copySummaryBtn = document.getElementById('btn-copy-summary');

// --- 4. CORE CONTROLLERS ---

function init() {
    renderActivityDeck();
    setupEventListeners();
    setupDragAndDrop();
    updateMetrics();
}

// Render available activities under active vibe
function renderActivityDeck() {
    activityDeck.innerHTML = '';
    const items = activitiesDatabase[selectedVibe] || [];

    items.forEach(act => {
        const card = document.createElement('div');
        card.className = 'activity-card';
        card.setAttribute('draggable', 'true');
        card.setAttribute('data-id', act.id);
        
        card.innerHTML = `
            <div class="card-top">
                <div class="card-icon-container">
                    <i class="fa-solid ${act.icon}"></i>
                </div>
                <div class="card-badges">
                    <span class="card-badge badge-cost">$${act.cost}</span>
                    <span class="card-badge"><i class="fa-regular fa-clock"></i> ${act.duration}h</span>
                </div>
            </div>
            <div class="card-mid">
                <h4 class="card-title">${act.title}</h4>
                <p class="card-desc">${act.desc}</p>
            </div>
            <div class="card-bot">
                <span class="card-energy"><i class="fa-solid fa-bolt"></i> ${act.energy} Energy</span>
                <button class="btn-card-add" data-id="${act.id}">Add</button>
            </div>
        `;
        
        // Add 3D Tilt interaction
        setupCard3DTilt(card);

        // Add Click Add Action
        card.querySelector('.btn-card-add').addEventListener('click', (e) => {
            e.stopPropagation();
            openSlotSelector(act);
        });

        // Set drag listeners
        card.addEventListener('dragstart', (e) => {
            activeDraggingActivity = act;
            card.classList.add('dragging');
            e.dataTransfer.setData('text/plain', act.id);
        });

        card.addEventListener('dragend', () => {
            activeDraggingActivity = null;
            card.classList.remove('dragging');
        });

        activityDeck.appendChild(card);
    });
}

// 3D Tilt calculations
function setupCard3DTilt(card) {
    card.addEventListener('mousemove', (e) => {
        // Disable tilt on mobile/tablets
        if (window.innerWidth <= 768) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Angle bounds: max 12deg tilt
        const rotateX = ((centerY - y) / centerY) * 12;
        const rotateY = ((x - centerX) / centerX) * 12;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
}

// Setup standard drag & drop
function setupDragAndDrop() {
    const dropzones = document.querySelectorAll('.slot-dropzone');

    dropzones.forEach(zone => {
        const slotId = zone.getAttribute('data-slot');

        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');

            if (activeDraggingActivity) {
                addActivityToSlot(activeDraggingActivity, slotId);
            }
        });
    });
}

// Add an activity into plan
function addActivityToSlot(activity, slotId) {
    plannedActivities[slotId] = { ...activity };
    renderBoardSlots();
    updateMetrics();
}

// Render planned board items
function renderBoardSlots() {
    Object.keys(plannedActivities).forEach(slotId => {
        const zone = document.querySelector(`.slot-dropzone[data-slot="${slotId}"]`);
        if (!zone) return;

        const container = zone.querySelector('.slot-items');
        container.innerHTML = '';

        const act = plannedActivities[slotId];
        if (act) {
            // Hide the default drop label if card is active
            zone.querySelector('.slot-label').style.display = 'none';

            const card = document.createElement('div');
            card.className = 'planned-card';
            card.innerHTML = `
                <div class="planned-info">
                    <span class="planned-title">${act.title}</span>
                    <span class="planned-meta">$${act.cost} • ${act.duration} hrs • ${act.energy}</span>
                </div>
                <button class="btn-remove-card" title="Remove activity"><i class="fa-solid fa-xmark"></i></button>
            `;

            card.querySelector('.btn-remove-card').addEventListener('click', () => {
                removeActivityFromSlot(slotId);
            });

            container.appendChild(card);
        } else {
            // Re-show label
            zone.querySelector('.slot-label').style.display = 'flex';
        }
    });
}

// Remove planned item
function removeActivityFromSlot(slotId) {
    plannedActivities[slotId] = null;
    renderBoardSlots();
    updateMetrics();
}

// --- 5. METRICS MATH & RENDER ---
function updateMetrics() {
    let totalCost = 0;
    let totalHours = 0;
    let energyValues = [];

    Object.values(plannedActivities).forEach(act => {
        if (act) {
            totalCost += act.cost;
            totalHours += act.duration;
            
            if (act.energy === 'Low') energyValues.push(1);
            else if (act.energy === 'Medium') energyValues.push(2);
            else if (act.energy === 'High') energyValues.push(3);
        }
    });

    // Cost Display
    valBudgetLabel.textContent = `$${totalCost.toFixed(2)}`;
    
    // Time Display
    valTimeLabel.textContent = `${totalHours} hrs`;

    // Energy display average
    if (energyValues.length > 0) {
        const avg = energyValues.reduce((a, b) => a + b, 0) / energyValues.length;
        if (avg < 1.7) {
            valEnergyLabel.textContent = 'Relaxing';
            valEnergyLabel.style.color = 'rgb(34, 211, 238)'; // Cyan
        } else if (avg < 2.5) {
            valEnergyLabel.textContent = 'Balanced';
            valEnergyLabel.style.color = 'rgb(192, 132, 252)'; // Purple
        } else {
            valEnergyLabel.textContent = 'High Energy';
            valEnergyLabel.style.color = 'rgb(251, 146, 60)'; // Orange
        }
    } else {
        valEnergyLabel.textContent = 'None';
        valEnergyLabel.style.color = 'var(--text-muted)';
    }

    // Update Slider Limit Bar
    const budgetPct = Math.min((totalCost / maxBudget) * 100, 100);
    budgetProgressFill.style.width = `${budgetPct}%`;

    if (totalCost > maxBudget) {
        budgetProgressFill.classList.add('danger');
        budgetWarningText.style.display = 'block';
    } else {
        budgetProgressFill.classList.remove('danger');
        budgetWarningText.style.display = 'none';
    }
}

// --- 6. MODAL INTERACTORS ---

function openSlotSelector(activity) {
    currentModalActivity = activity;
    modalActivityTitle.textContent = activity.title;
    slotModal.classList.add('active');
}

function closeSlotSelector() {
    slotModal.classList.remove('active');
    currentModalActivity = null;
}

// Custom Activity submission
function handleCustomActivity(e) {
    e.preventDefault();
    
    const title = document.getElementById('custom-title').value;
    const cost = parseFloat(document.getElementById('custom-cost').value) || 0;
    const duration = parseFloat(document.getElementById('custom-duration').value) || 0;
    const category = document.getElementById('custom-vibe').value;
    const icon = document.getElementById('custom-icon').value;
    const desc = document.getElementById('custom-desc').value || 'User custom activity';

    // Energy level map based on duration / type
    let energy = 'Medium';
    if (duration > 3) energy = 'High';
    else if (duration < 1.5) energy = 'Low';

    const customAct = {
        id: 'user_' + Date.now(),
        title: title,
        cost: cost,
        duration: duration,
        energy: energy,
        icon: icon,
        desc: desc
    };

    // Prompt user with slot modal directly to assign immediately
    closeCustomModalDialog();
    setTimeout(() => {
        openSlotSelector(customAct);
    }, 300);
}

function openCustomActivity() {
    customModal.classList.add('active');
}

function closeCustomModalDialog() {
    customModal.classList.remove('active');
    customActivityForm.reset();
}

// Share summary generator
function openExportSummary() {
    let summaryText = `⭐ VIBEPLAN WEEKEND PLAN ⭐\n`;
    summaryText += `Vibe Setting: ${selectedVibe.toUpperCase()}\n`;
    summaryText += `==================================\n\n`;

    let totalCost = 0;
    let totalHrs = 0;
    let hasPlan = false;

    // Filter day headings
    const slotsOrder = [
        { id: 'Friday-Night', label: 'FRIDAY NIGHT' },
        { id: 'Saturday-Morning', label: 'SATURDAY MORNING' },
        { id: 'Saturday-Afternoon', label: 'SATURDAY AFTERNOON' },
        { id: 'Saturday-Night', label: 'SATURDAY NIGHT' },
        { id: 'Sunday-Morning', label: 'SUNDAY MORNING' },
        { id: 'Sunday-Afternoon', label: 'SUNDAY AFTERNOON' },
        { id: 'Sunday-Night', label: 'SUNDAY NIGHT' }
    ];

    slotsOrder.forEach(slot => {
        const act = plannedActivities[slot.id];
        if (act) {
            hasPlan = true;
            summaryText += `[${slot.label}]\n`;
            summaryText += `  └─ ${act.title} ($${act.cost} • ${act.duration}h)\n`;
            summaryText += `     "${act.desc}"\n\n`;
            totalCost += act.cost;
            totalHrs += act.duration;
        }
    });

    if (!hasPlan) {
        summaryText += `No activities scheduled yet. Grab some cards and start planning your perfect weekend!\n\n`;
    }

    summaryText += `==================================\n`;
    summaryText += `Total Planned Cost: $${totalCost.toFixed(2)} (Target: $${maxBudget})\n`;
    summaryText += `Total Active Time: ${totalHrs} hours\n`;
    summaryText += `Generated on ${new Date().toLocaleDateString()}\n`;

    summaryTextBox.textContent = summaryText;
    exportModal.classList.add('active');
}

function closeExportModalDialog() {
    exportModal.classList.remove('active');
}

// Copy clipboard
function copySummary() {
    navigator.clipboard.writeText(summaryTextBox.textContent)
        .then(() => {
            const originalText = copySummaryBtn.innerHTML;
            copySummaryBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
            setTimeout(() => {
                copySummaryBtn.innerHTML = originalText;
            }, 2000);
        })
        .catch(err => {
            console.error('Clipboard copy failed', err);
        });
}

// --- 7. EVENT LISTENERS SETUP ---
function setupEventListeners() {
    // Vibe selectors
    const vibeNames = {
        cozy: 'Cozy & Chill',
        adventure: 'Wild Adventure',
        creative: 'Creative Hub',
        city: 'City Lights'
    };

    vibeCards.forEach(card => {
        card.addEventListener('click', () => {
            vibeCards.forEach(c => c.classList.remove('active-vibe'));
            card.classList.add('active-vibe');
            
            selectedVibe = card.getAttribute('data-vibe');
            
            // Update UI displays
            if (currentVibeNameDisplay) {
                currentVibeNameDisplay.textContent = vibeNames[selectedVibe] || selectedVibe;
            }
            
            // Adjust body theme class
            document.body.className = '';
            document.body.classList.add(`theme-${selectedVibe}`);
            
            renderActivityDeck();
        });
    });

    // Budget slider limit
    maxBudgetSlider.addEventListener('input', (e) => {
        maxBudget = parseInt(e.target.value);
        maxBudgetLabel.textContent = `$${maxBudget}`;
        updateMetrics();
    });

    // Toggle 3D rotation board
    toggle3DButton.addEventListener('click', () => {
        board3DContainer.classList.toggle('mode-3d');
        toggle3DButton.classList.toggle('active');
    });

    // Clear plan
    clearPlanButton.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your current weekend plan?')) {
            Object.keys(plannedActivities).forEach(k => {
                plannedActivities[k] = null;
            });
            renderBoardSlots();
            updateMetrics();
        }
    });

    // Slot Picker Modal Selection
    slotSelectors.forEach(btn => {
        btn.addEventListener('click', () => {
            const slotId = btn.getAttribute('data-select');
            if (currentModalActivity) {
                addActivityToSlot(currentModalActivity, slotId);
            }
            closeSlotSelector();
        });
    });

    // Modal Closes
    closeSlotModal.addEventListener('click', closeSlotSelector);
    slotModal.addEventListener('click', (e) => {
        if (e.target === slotModal) closeSlotSelector();
    });

    // Custom Creator Modal Triggers
    openCustomModalBtn.addEventListener('click', openCustomActivity);
    closeCustomModal.addEventListener('click', closeCustomModalDialog);
    cancelCustomBtn.addEventListener('click', closeCustomModalDialog);
    customModal.addEventListener('click', (e) => {
        if (e.target === customModal) closeCustomModalDialog();
    });
    customActivityForm.addEventListener('submit', handleCustomActivity);

    // Export summary triggers
    openExportModalBtn.addEventListener('click', openExportSummary);
    closeExportModal.addEventListener('click', closeExportModalDialog);
    exportModal.addEventListener('click', (e) => {
        if (e.target === exportModal) closeExportModalDialog();
    });
    copySummaryBtn.addEventListener('click', copySummary);
}

// Start application
window.addEventListener('DOMContentLoaded', init);
