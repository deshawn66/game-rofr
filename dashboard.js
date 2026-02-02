/* ============================================
   CLAUDE GAME - DASHBOARD LOGIC
   Skyrim-Style Goal Tracking System
   ============================================ */

// Global state
let dashboardState = null;
let soundEnabled = true;

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
    setupEventListeners();
    startLiveUpdates();
});

// Initialize the dashboard with data
function initializeDashboard() {
    // Use sample data if available, otherwise create default
    dashboardState = typeof DASHBOARD_DATA !== 'undefined' ? DASHBOARD_DATA : getDefaultState();

    renderAll();
    updateTimestamp();
}

// Render all dashboard components
function renderAll() {
    renderCharacter();
    renderTreasury();
    renderContracts();
    renderQuests();
    renderCampaign();
    renderOmens();
    renderJournal();
    renderCodex();
    renderActivity();
    updateDayWeek();
}

// ============================================
// CHARACTER PANEL
// ============================================

function renderCharacter() {
    const { character } = dashboardState;

    // Name
    document.getElementById('character-name').textContent = character.name;

    // Portrait
    const portraitEl = document.getElementById('character-portrait');
    if (character.portrait) {
        portraitEl.innerHTML = `<img src="${character.portrait}" alt="${character.name}">`;
    } else {
        portraitEl.innerHTML = `<span class="portrait-initial">${character.name.charAt(0)}</span>`;
    }

    // Abilities
    const abilitiesList = document.getElementById('abilities-list');
    abilitiesList.innerHTML = character.abilities.map(ability => `
        <li>
            <span class="ability-name">${ability.name}</span>
            <div class="ability-bar">
                <div class="ability-fill" style="width: ${ability.level}%"></div>
            </div>
        </li>
    `).join('');

    // Weaknesses
    const weaknessesList = document.getElementById('weaknesses-list');
    weaknessesList.innerHTML = character.weaknesses.map(weakness => `
        <li>
            <span class="weakness-name">${weakness.name}</span>
            <div class="weakness-bar">
                <div class="weakness-fill" style="width: ${weakness.severity}%"></div>
            </div>
        </li>
    `).join('');
}

// ============================================
// TREASURY SECTION
// ============================================

function renderTreasury() {
    const { treasury } = dashboardState;

    document.getElementById('treasury-type').textContent = treasury.type;
    document.getElementById('current-treasury').textContent = formatCurrency(treasury.current);
    document.getElementById('treasury-goal').textContent = formatCurrency(treasury.goal);

    const percent = Math.round((treasury.current / treasury.goal) * 100);
    document.getElementById('treasury-percent').textContent = `${percent}%`;
    document.getElementById('treasury-bar').style.width = `${Math.min(percent, 100)}%`;

    // Pipeline
    const pipelinePercent = Math.round((treasury.pipeline / treasury.goal) * 100);
    document.getElementById('pipeline-value').textContent = formatCurrency(treasury.pipeline);
    document.getElementById('pipeline-percent').textContent = `${pipelinePercent}%`;

    const pipelineMarker = document.getElementById('pipeline-marker');
    pipelineMarker.style.left = `${Math.min(percent + pipelinePercent, 100)}%`;
}

// ============================================
// GUILD CONTRACTS
// ============================================

function renderContracts() {
    const { contracts } = dashboardState;

    const activeContracts = contracts.filter(c => c.status === 'active' || c.status === 'progress');
    const pipelineContracts = contracts.filter(c => c.status === 'pending' || c.status === 'pipeline');

    document.getElementById('active-contracts').textContent = activeContracts.length;
    document.getElementById('pipeline-contracts').textContent = pipelineContracts.length;

    const contractsList = document.getElementById('contracts-list');
    let html = '';

    // Active contracts
    activeContracts.forEach(contract => {
        html += renderContractCard(contract);
    });

    // Divider
    if (pipelineContracts.length > 0) {
        html += `<div class="contract-divider">PIPELINE</div>`;
        pipelineContracts.forEach(contract => {
            html += renderContractCard(contract);
        });
    }

    contractsList.innerHTML = html;
}

function renderContractCard(contract) {
    const statusClass = contract.status === 'active' ? 'active' :
                       contract.status === 'progress' ? 'progress' : 'pending';
    const statusText = contract.status.toUpperCase().replace('PROGRESS', 'IN PROGRESS');
    const valueText = contract.recurring ? `${formatCurrency(contract.value)}/mo` :
                     `${formatCurrency(contract.value)} One-time`;

    return `
        <div class="contract-card">
            <div class="contract-header">
                <span class="contract-name">${contract.name}</span>
                <span class="contract-value">${valueText}</span>
            </div>
            <span class="contract-status ${statusClass}">${statusText}</span>
            <p class="contract-description">${contract.description}</p>
        </div>
    `;
}

// ============================================
// QUEST LOG
// ============================================

function renderQuests() {
    const { quests, currentWeek } = dashboardState;

    document.getElementById('quest-week').textContent = currentWeek;
    document.getElementById('quest-hint').textContent = `"${quests.hint || 'Your journey awaits'}"`;

    // Calculate quest count
    const allSteps = [...(quests.main?.steps || []), ...quests.side.flatMap(q => q.steps || [])];
    const completedSteps = allSteps.filter(s => s.completed).length;
    document.getElementById('quest-count').textContent = `${completedSteps}/${allSteps.length}`;

    // Main Quest
    const mainQuestContainer = document.getElementById('main-quest-container');
    if (quests.main) {
        mainQuestContainer.innerHTML = renderQuestCard(quests.main, true);
    }

    // Side Quests
    const sideQuestsContainer = document.getElementById('side-quests-container');
    sideQuestsContainer.innerHTML = quests.side.map(quest => renderSideQuestCard(quest)).join('');
}

function renderQuestCard(quest, isMain = false) {
    const stepsHtml = quest.steps.map((step, index) => `
        <div class="quest-step ${step.completed ? 'completed' : ''}"
             onclick="toggleQuestStep('main', ${index})"
             data-quest-type="main"
             data-step-index="${index}">
            <div class="step-checkbox"></div>
            <span class="step-text">${step.text}</span>
        </div>
    `).join('');

    return `
        <div class="quest-card main-quest">
            <div class="quest-label">◆ MAIN QUEST</div>
            <h4 class="quest-title">${quest.title}</h4>
            <p class="quest-description">${quest.description}</p>
            <div class="quest-steps">
                ${stepsHtml}
            </div>
        </div>
    `;
}

function renderSideQuestCard(quest) {
    const stepsHtml = quest.steps ? quest.steps.map((step, index) => `
        <div class="quest-step ${step.completed ? 'completed' : ''}"
             onclick="toggleQuestStep('${quest.id}', ${index})"
             data-quest-id="${quest.id}"
             data-step-index="${index}">
            <div class="step-checkbox"></div>
            <span class="step-text">${step.text}</span>
        </div>
    `).join('') : '';

    return `
        <div class="side-quest-card">
            <div class="side-quest-header">
                <h4 class="side-quest-title">${quest.title}</h4>
                <span class="side-quest-status">${quest.status || ''}</span>
            </div>
            <p class="side-quest-description">${quest.description}</p>
            ${stepsHtml ? `<div class="quest-steps">${stepsHtml}</div>` : ''}
        </div>
    `;
}

// Toggle quest step completion
function toggleQuestStep(questId, stepIndex) {
    let step;

    if (questId === 'main') {
        step = dashboardState.quests.main.steps[stepIndex];
    } else {
        const quest = dashboardState.quests.side.find(q => q.id === questId);
        if (quest && quest.steps) {
            step = quest.steps[stepIndex];
        }
    }

    if (step) {
        step.completed = !step.completed;

        if (step.completed) {
            playQuestSound();
            showNotification('Quest Step Completed');
            addActivityEntry(`Completed: ${step.text}`);
        }

        renderQuests();
        saveState();
    }
}

// ============================================
// CAMPAIGN PROGRESS
// ============================================

function renderCampaign() {
    const { campaign } = dashboardState;

    document.getElementById('current-phase').textContent = campaign.currentPhase;
    document.getElementById('footer-phase').textContent = campaign.currentPhase;
    document.getElementById('footer-phase-name').textContent = campaign.phases[campaign.currentPhase - 1]?.name || '';

    const phasesList = document.getElementById('phases-list');
    phasesList.innerHTML = campaign.phases.map((phase, index) => {
        const phaseNum = index + 1;
        let status = 'locked';

        if (phaseNum < campaign.currentPhase) {
            status = 'completed';
        } else if (phaseNum === campaign.currentPhase) {
            status = 'active';
        }

        const progressText = phase.locked ? 'LOCKED' : `${phase.progress}%`;

        return `
            <div class="phase-item ${status === 'locked' ? 'locked' : ''}">
                <div class="phase-indicator ${status}"></div>
                <div class="phase-content">
                    <span>
                        <span class="phase-number">${phaseNum}</span>
                        <span class="phase-name">${phase.name}</span>
                    </span>
                    <span class="phase-progress">${progressText}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================
// OMENS & WARNINGS
// ============================================

function renderOmens() {
    const { omens } = dashboardState;

    document.getElementById('omen-count').textContent = omens.length;

    const omensList = document.getElementById('omens-list');
    omensList.innerHTML = omens.map(omen => {
        const icons = {
            warning: '⚠',
            success: '✓',
            info: '◆'
        };

        return `
            <div class="omen-item ${omen.type}">
                <span class="omen-icon">${icons[omen.type] || '◆'}</span>
                <span>${omen.text}</span>
            </div>
        `;
    }).join('');
}

// ============================================
// JOURNAL
// ============================================

function renderJournal() {
    const { journal } = dashboardState;

    const journalEntries = document.getElementById('journal-entries');
    journalEntries.innerHTML = journal.map(entry => `
        <div class="journal-entry">
            <div class="journal-date">${formatDate(entry.date)}</div>
            <h3 class="journal-title">${entry.title}</h3>
            <div class="journal-content">${entry.content}</div>
        </div>
    `).join('');
}

// ============================================
// CODEX
// ============================================

function renderCodex() {
    const { codex } = dashboardState;

    const codexSections = document.getElementById('codex-sections');
    codexSections.innerHTML = codex.map(section => `
        <div class="codex-section">
            <h3 class="codex-section-title">${section.title}</h3>
            ${section.items.map(item => `
                <div class="codex-item">• ${item}</div>
            `).join('')}
        </div>
    `).join('');
}

// ============================================
// ACTIVITY LOG
// ============================================

function renderActivity() {
    const { activity } = dashboardState;

    const activityLog = document.getElementById('activity-log');
    activityLog.innerHTML = activity.map(entry => `
        <div class="activity-entry">
            <span class="activity-time">${formatTime(entry.time)}</span>
            <span class="activity-text">${entry.text}</span>
        </div>
    `).join('');
}

function addActivityEntry(text) {
    dashboardState.activity.unshift({
        time: new Date().toISOString(),
        text: text
    });

    // Keep only last 50 entries
    if (dashboardState.activity.length > 50) {
        dashboardState.activity = dashboardState.activity.slice(0, 50);
    }

    renderActivity();
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = e.target.dataset.tab;
            handleNavigation(tab);
        });
    });

    // Treasury toggle
    document.getElementById('treasury-toggle').addEventListener('click', () => {
        // Future: expand treasury records
        console.log('Treasury records clicked');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'j' && e.ctrlKey) {
            e.preventDefault();
            openModal('journal-modal');
        }
        if (e.key === 'c' && e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            openModal('codex-modal');
        }
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function handleNavigation(tab) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.tab === tab) {
            item.classList.add('active');
        }
    });

    // Handle tab-specific actions
    switch (tab) {
        case 'journal':
            openModal('journal-modal');
            break;
        case 'codex':
            openModal('codex-modal');
            break;
        case 'activity':
            openModal('activity-modal');
            break;
        case 'player':
            closeAllModals();
            break;
        default:
            console.log(`Tab ${tab} selected`);
    }
}

// ============================================
// MODALS
// ============================================

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// ============================================
// NOTIFICATIONS & SOUNDS
// ============================================

function showNotification(text) {
    const notification = document.getElementById('quest-notification');
    notification.querySelector('.notification-text').textContent = text;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}

function playQuestSound() {
    if (!soundEnabled) return;

    try {
        // Create Skyrim-like quest completion sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();

        // Main chime - magical ascending tone
        const playChime = (startTime, frequency, duration) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(frequency, startTime);
            oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, startTime + duration * 0.3);

            gainNode.gain.setValueAtTime(0, startTime);
            gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

            oscillator.start(startTime);
            oscillator.stop(startTime + duration);
        };

        // Harmonic shimmer
        const playShimmer = (startTime, frequency, duration) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(frequency, startTime);

            gainNode.gain.setValueAtTime(0, startTime);
            gainNode.gain.linearRampToValueAtTime(0.08, startTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

            oscillator.start(startTime);
            oscillator.stop(startTime + duration);
        };

        const now = audioContext.currentTime;

        // Main ascending chimes (Skyrim-like chord progression)
        playChime(now, 523.25, 0.4);       // C5
        playChime(now + 0.08, 659.25, 0.4); // E5
        playChime(now + 0.16, 783.99, 0.5); // G5
        playChime(now + 0.24, 1046.50, 0.6); // C6

        // Harmonic shimmer overlay
        playShimmer(now + 0.1, 1318.51, 0.5);  // E6
        playShimmer(now + 0.2, 1567.98, 0.4);  // G6

        // Cleanup after sound completes
        setTimeout(() => {
            audioContext.close();
        }, 1500);

    } catch (e) {
        console.log('Audio playback not available:', e);
    }
}

// ============================================
// UTILITIES
// ============================================

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).toUpperCase();
}

function formatTime(timeString) {
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function updateDayWeek() {
    const { startDate } = dashboardState;
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.ceil(diffDays / 7);

    document.getElementById('current-day').textContent = diffDays;
    document.getElementById('current-week').textContent = weeks;
}

function updateTimestamp() {
    const now = new Date();
    document.getElementById('last-sync').textContent = now.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).toUpperCase();
}

// ============================================
// STATE PERSISTENCE
// ============================================

function saveState() {
    try {
        localStorage.setItem('claudeGameState', JSON.stringify(dashboardState));
    } catch (e) {
        console.log('Could not save state:', e);
    }
}

function loadState() {
    try {
        const saved = localStorage.getItem('claudeGameState');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.log('Could not load state:', e);
    }
    return null;
}

// ============================================
// LIVE UPDATES
// ============================================

function startLiveUpdates() {
    // Update timestamp every minute
    setInterval(() => {
        updateTimestamp();
        updateDayWeek();
    }, 60000);

    // Check for data file updates (for Claude Code integration)
    setInterval(checkForUpdates, 5000);
}

async function checkForUpdates() {
    // This would be enhanced for Claude Code integration
    // For now, just update the timestamp
    updateTimestamp();
}

// ============================================
// DEFAULT STATE
// ============================================

function getDefaultState() {
    return {
        startDate: new Date().toISOString(),
        currentWeek: 1,
        character: {
            name: 'YOUR NAME',
            portrait: null,
            abilities: [
                { name: 'Primary Skill', level: 70 },
                { name: 'Secondary Skill', level: 50 },
                { name: 'Support Skill', level: 40 }
            ],
            weaknesses: [
                { name: 'Main Challenge', severity: 60 },
                { name: 'Secondary Challenge', severity: 40 }
            ]
        },
        treasury: {
            type: 'RECURRING FLOOR',
            current: 0,
            goal: 10000,
            pipeline: 0
        },
        contracts: [],
        quests: {
            hint: 'Your journey awaits',
            main: {
                title: 'Set Your Main Goal',
                description: 'Define your primary objective to begin tracking.',
                steps: [
                    { text: 'Define your goal', completed: false },
                    { text: 'Break it into steps', completed: false },
                    { text: 'Start working', completed: false }
                ]
            },
            side: []
        },
        campaign: {
            currentPhase: 1,
            phases: [
                { name: 'Initialization', progress: 0 },
                { name: 'Growth', progress: 0, locked: true },
                { name: 'Expansion', progress: 0, locked: true }
            ]
        },
        omens: [
            { type: 'info', text: 'Welcome to Claude Game. Set up your profile to begin.' }
        ],
        journal: [
            {
                date: new Date().toISOString(),
                title: 'Journey Begins',
                content: 'A new chapter starts today. Set your goals and begin tracking your progress.'
            }
        ],
        codex: [
            {
                title: 'CORE OBJECTIVES',
                items: ['Define your primary goal', 'Track daily progress', 'Review weekly']
            },
            {
                title: 'KNOWN TRAPS',
                items: ['Avoid scope creep', 'Stay focused on main quest']
            }
        ],
        activity: [
            { time: new Date().toISOString(), text: 'Dashboard initialized' }
        ]
    };
}

// ============================================
// API FOR CLAUDE CODE INTEGRATION
// ============================================

// These functions can be called by Claude Code to update the dashboard

window.ClaudeGame = {
    // Update quest step
    updateQuestStep: function(questId, stepIndex, completed) {
        if (questId === 'main') {
            dashboardState.quests.main.steps[stepIndex].completed = completed;
        } else {
            const quest = dashboardState.quests.side.find(q => q.id === questId);
            if (quest && quest.steps) {
                quest.steps[stepIndex].completed = completed;
            }
        }
        if (completed) {
            playQuestSound();
            showNotification('Quest Step Completed');
        }
        renderQuests();
        saveState();
    },

    // Add new quest
    addQuest: function(quest, isMain = false) {
        if (isMain) {
            dashboardState.quests.main = quest;
        } else {
            dashboardState.quests.side.push(quest);
        }
        renderQuests();
        saveState();
        showNotification('New Quest Added');
    },

    // Update treasury
    updateTreasury: function(current, pipeline) {
        dashboardState.treasury.current = current;
        dashboardState.treasury.pipeline = pipeline;
        renderTreasury();
        saveState();
    },

    // Add journal entry
    addJournalEntry: function(title, content) {
        dashboardState.journal.unshift({
            date: new Date().toISOString(),
            title: title,
            content: content
        });
        renderJournal();
        saveState();
    },

    // Add omen/warning
    addOmen: function(type, text) {
        dashboardState.omens.unshift({ type, text });
        renderOmens();
        saveState();
    },

    // Add activity
    addActivity: function(text) {
        addActivityEntry(text);
        saveState();
    },

    // Update contract status
    updateContract: function(contractName, status) {
        const contract = dashboardState.contracts.find(c => c.name === contractName);
        if (contract) {
            contract.status = status;
            renderContracts();
            saveState();
        }
    },

    // Full state update (from JSON file)
    updateState: function(newState) {
        dashboardState = { ...dashboardState, ...newState };
        renderAll();
        saveState();
    },

    // Get current state
    getState: function() {
        return dashboardState;
    },

    // Toggle sound
    toggleSound: function() {
        soundEnabled = !soundEnabled;
        return soundEnabled;
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ClaudeGame: window.ClaudeGame };
}
