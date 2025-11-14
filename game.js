// Hilarious loan officer problems
const loanProblems = [
    {
        emoji: "🐕",
        text: "Client wants a loan to start a dog walking business, but listed their own dog as their only reference.",
        difficulty: 1
    },
    {
        emoji: "🎪",
        text: "Applicant claims to be a 'professional circus clown' but their income statement is literally written in crayon.",
        difficulty: 1
    },
    {
        emoji: "🏰",
        text: "Client is trying to get a mortgage for a 'slightly haunted' castle. They insist the ghosts will help with payments.",
        difficulty: 2
    },
    {
        emoji: "🦖",
        text: "Borrower wants to finance a dinosaur theme park. When asked about safety, they said 'What could possibly go wrong?'",
        difficulty: 2
    },
    {
        emoji: "🧙",
        text: "Wizard applying for a small business loan. Collateral: 'One magic wand, slightly used.' Credit score: 'Unknown in mortal realms.'",
        difficulty: 2
    },
    {
        emoji: "🎮",
        text: "Gamer wants a loan to go pro. Lists 'Fortnite Victory Royales' as professional experience. Resume is a Twitch highlight reel.",
        difficulty: 1
    },
    {
        emoji: "🧛",
        text: "Vampire applying for a night club business loan. Can only do meetings after sunset. References are all 'deceased.'",
        difficulty: 3
    },
    {
        emoji: "🦄",
        text: "Client wants to refinance their unicorn farm. Problem: Unicorns aren't real. Their response: 'That's what they want you to think.'",
        difficulty: 3
    },
    {
        emoji: "🎭",
        text: "Method actor applying for a loan while IN CHARACTER as a broke artist. Won't break character to sign documents.",
        difficulty: 2
    },
    {
        emoji: "🚀",
        text: "Applicant wants a loan to move to Mars. Elon Musk hasn't returned their calls. They're going anyway.",
        difficulty: 3
    },
    {
        emoji: "🍕",
        text: "Pizza delivery driver wants a mortgage. Down payment? A lifetime supply of pizza. They're serious.",
        difficulty: 1
    },
    {
        emoji: "👽",
        text: "Alien (claims to be from Area 51) wants a home loan. Social Security number is in hieroglyphics.",
        difficulty: 3
    },
    {
        emoji: "🎪",
        text: "Trapeze artist wants to buy a house. Insists on inspecting it while doing backflips. Also, afraid of ground floors.",
        difficulty: 2
    },
    {
        emoji: "🧜",
        text: "Mermaid applying for a beachfront property. Needs special accommodations: 'House must be 80% underwater.'",
        difficulty: 3
    },
    {
        emoji: "🎸",
        text: "Broke musician wants a loan. Collateral: 'My sick guitar skills and a dream, man.' Credit score: 420.",
        difficulty: 1
    },
    {
        emoji: "🦸",
        text: "Superhero applying for a loan to rebuild their secret lair. Won't disclose identity. Wants to pay in 'saved lives.'",
        difficulty: 3
    },
    {
        emoji: "🐉",
        text: "Dragon wants a business loan to start a gold hoarding consultancy. Keeps trying to eat the application forms.",
        difficulty: 3
    },
    {
        emoji: "🤖",
        text: "Robot applying for a car loan. Wants to buy a Tesla (for the irony). Down payment calculated in Bitcoin.",
        difficulty: 2
    },
    {
        emoji: "🎅",
        text: "Santa Claus wants a line of credit. Lists 'All children worldwide' as dependents. Tax situation is 'complicated.'",
        difficulty: 3
    },
    {
        emoji: "🦇",
        text: "Batman wants an anonymous loan. Won't provide ID. Just grunts and slides a briefcase of cash across the desk.",
        difficulty: 3
    },
    {
        emoji: "🧟",
        text: "Zombie wants a small business loan for a brain food truck. Business plan literally says 'BRAAAAINS' 47 times.",
        difficulty: 2
    },
    {
        emoji: "🐙",
        text: "Octopus wants a loan to open a typing school. Can fill out 8 applications simultaneously but none make sense.",
        difficulty: 2
    },
    {
        emoji: "🤡",
        text: "Retired clown wants a reverse mortgage. House is suspiciously small on the outside, impossibly big on the inside.",
        difficulty: 2
    },
    {
        emoji: "🏴‍☠️",
        text: "Pirate wants a boat loan. Collateral: 'Buried treasure map.' Location: 'X marks the spot, matey!' (refuses to elaborate)",
        difficulty: 3
    },
    {
        emoji: "🧙‍♀️",
        text: "Witch applying for a home loan. Previous residence: Gingerbread house. Reason for moving: 'Children kept trying to eat it.'",
        difficulty: 3
    }
];

// Game state
let gameState = {
    playerScore: 0,
    doraScore: 0,
    playerStress: 0,
    doraStress: 0,
    round: 0,
    currentProblem: null,
    isPlayerTurn: true,
    gameActive: false
};

// DOM elements
const startBtn = document.getElementById('startBtn');
const bounceBtn = document.getElementById('bounceBtn');
const solveBtn = document.getElementById('solveBtn');
const problemCard = document.getElementById('problem');
const problemText = document.getElementById('problemText');
const problemEmoji = document.querySelector('.problem-emoji');
const messageDiv = document.getElementById('message');
const logDiv = document.getElementById('log');
const playerScoreDiv = document.getElementById('playerScore');
const doraScoreDiv = document.getElementById('doraScore');
const playerStressBar = document.getElementById('playerStress');
const doraStressBar = document.getElementById('doraStress');

// Event listeners
startBtn.addEventListener('click', startGame);
bounceBtn.addEventListener('click', bounceProblem);
solveBtn.addEventListener('click', solveProblem);

function startGame() {
    gameState = {
        playerScore: 0,
        doraScore: 0,
        playerStress: 0,
        doraStress: 0,
        round: 0,
        currentProblem: null,
        isPlayerTurn: true,
        gameActive: true
    };

    updateDisplay();
    logDiv.innerHTML = '';
    startBtn.disabled = true;
    showMessage("🎮 Game Started! Get ready for chaos!", 'success');

    setTimeout(() => {
        nextRound();
    }, 1500);
}

function nextRound() {
    if (!gameState.gameActive) return;

    gameState.round++;
    gameState.currentProblem = loanProblems[Math.floor(Math.random() * loanProblems.length)];
    gameState.isPlayerTurn = Math.random() > 0.5; // Randomly decide who gets it first

    displayProblem();

    if (gameState.isPlayerTurn) {
        showMessage("💼 A wild loan problem appears! It's your turn!", 'info');
        bounceBtn.disabled = false;
        solveBtn.disabled = false;
    } else {
        showMessage("📞 Dora receives a call...", 'info');
        bounceBtn.disabled = true;
        solveBtn.disabled = true;
        doraDecision();
    }
}

function displayProblem() {
    problemEmoji.textContent = gameState.currentProblem.emoji;
    problemText.textContent = gameState.currentProblem.text;

    problemCard.classList.remove('bouncing', 'problem-to-you', 'problem-to-dora');

    if (gameState.isPlayerTurn) {
        problemCard.classList.add('problem-to-you');
    } else {
        problemCard.classList.add('problem-to-dora');
    }

    problemCard.classList.add('bouncing');
}

function bounceProblem() {
    if (!gameState.gameActive || !gameState.isPlayerTurn) return;

    bounceBtn.disabled = true;
    solveBtn.disabled = true;

    problemCard.classList.add('bouncing');
    addLog(`You bounced the ${gameState.currentProblem.emoji} problem to Dora!`);
    showMessage("🏐 BOUNCE! Dora's problem now!", 'bounce');

    // Increase player stress for avoiding responsibility
    gameState.playerStress += gameState.currentProblem.difficulty * 3;
    updateDisplay();

    setTimeout(() => {
        gameState.isPlayerTurn = false;
        displayProblem();
        doraDecision();
    }, 1000);
}

function solveProblem() {
    if (!gameState.gameActive || !gameState.isPlayerTurn) return;

    bounceBtn.disabled = true;
    solveBtn.disabled = true;

    const problem = gameState.currentProblem;
    const success = Math.random() > (problem.difficulty * 0.25); // Harder problems = lower success rate

    if (success) {
        gameState.playerScore += problem.difficulty * 10;
        gameState.playerStress = Math.max(0, gameState.playerStress - 5);
        problemCard.classList.add('spinning');
        addLog(`✅ You solved the ${problem.emoji} problem! +${problem.difficulty * 10} points!`);
        showMessage("🎉 NAILED IT! Problem solved!", 'success');
    } else {
        gameState.playerStress += problem.difficulty * 10;
        problemCard.classList.add('shaking');
        addLog(`❌ You tried to solve ${problem.emoji} but it backfired! Stress +${problem.difficulty * 10}!`);
        showMessage("💥 OH NO! That made it worse!", 'error');
    }

    updateDisplay();
    checkGameOver();

    if (gameState.gameActive) {
        setTimeout(nextRound, 2500);
    }
}

function doraDecision() {
    setTimeout(() => {
        if (!gameState.gameActive) return;

        const problem = gameState.currentProblem;
        // Dora is slightly more likely to solve than bounce
        const willSolve = Math.random() > 0.4;

        if (willSolve) {
            const success = Math.random() > (problem.difficulty * 0.2); // Dora is slightly better

            if (success) {
                gameState.doraScore += problem.difficulty * 10;
                gameState.doraStress = Math.max(0, gameState.doraStress - 5);
                problemCard.classList.add('spinning');
                addLog(`✅ Dora solved the ${problem.emoji} problem! She earned ${problem.difficulty * 10} points!`);
                showMessage("🎒 Dora: '¡Lo hice!' Problem solved!", 'success');
            } else {
                gameState.doraStress += problem.difficulty * 10;
                problemCard.classList.add('shaking');
                addLog(`❌ Dora tried but failed on ${problem.emoji}! Her stress increased!`);
                showMessage("🎒 Dora: '¡Ay no!' That didn't work!", 'error');
            }
        } else {
            problemCard.classList.add('bouncing');
            gameState.doraStress += problem.difficulty * 3;
            addLog(`🏐 Dora bounced the ${problem.emoji} problem back to you!`);
            showMessage("🎒 Dora: 'Your turn, amigo!'", 'bounce');

            setTimeout(() => {
                gameState.isPlayerTurn = true;
                displayProblem();
                bounceBtn.disabled = false;
                solveBtn.disabled = false;
                return;
            }, 1000);

            updateDisplay();
            return;
        }

        updateDisplay();
        checkGameOver();

        if (gameState.gameActive) {
            setTimeout(nextRound, 2500);
        }
    }, 2000);
}

function updateDisplay() {
    playerScoreDiv.textContent = gameState.playerScore;
    doraScoreDiv.textContent = gameState.doraScore;

    playerStressBar.style.width = `${Math.min(gameState.playerStress, 100)}%`;
    doraStressBar.style.width = `${Math.min(gameState.doraStress, 100)}%`;

    // Change stress bar color based on level
    if (gameState.playerStress > 75) {
        playerStressBar.style.background = '#f44336';
    } else if (gameState.playerStress > 40) {
        playerStressBar.style.background = '#ff9800';
    } else {
        playerStressBar.style.background = '#4caf50';
    }

    if (gameState.doraStress > 75) {
        doraStressBar.style.background = '#f44336';
    } else if (gameState.doraStress > 40) {
        doraStressBar.style.background = '#ff9800';
    } else {
        doraStressBar.style.background = '#4caf50';
    }
}

function checkGameOver() {
    if (gameState.playerStress >= 100) {
        endGame(`💥 YOU STRESSED OUT! Dora wins with ${gameState.doraScore} points!`);
    } else if (gameState.doraStress >= 100) {
        endGame(`🎉 DORA STRESSED OUT! You win with ${gameState.playerScore} points!`);
    } else if (gameState.round >= 15) {
        // After 15 rounds, highest score wins
        if (gameState.playerScore > gameState.doraScore) {
            endGame(`🏆 YOU WIN! Final score: ${gameState.playerScore} vs ${gameState.doraScore}`);
        } else if (gameState.doraScore > gameState.playerScore) {
            endGame(`🎒 DORA WINS! Final score: ${gameState.doraScore} vs ${gameState.playerScore}`);
        } else {
            endGame(`🤝 IT'S A TIE! Both scored ${gameState.playerScore} points!`);
        }
    }
}

function endGame(message) {
    gameState.gameActive = false;
    bounceBtn.disabled = true;
    solveBtn.disabled = true;
    startBtn.disabled = false;

    showMessage(message, 'success');
    addLog(`🎮 GAME OVER! ${message}`);

    problemText.textContent = "Game Over! Click 'Start Game' to play again!";
    problemEmoji.textContent = "🏁";
}

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.style.color = type === 'error' ? '#f44336' :
                            type === 'success' ? '#4caf50' :
                            type === 'bounce' ? '#f5576c' : '#764ba2';
}

function addLog(text) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `Round ${gameState.round}: ${text}`;
    logDiv.insertBefore(entry, logDiv.firstChild);
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showMessage('🎮 CHEAT ACTIVATED: Dora will now solve everything!', 'success');
        addLog('🎮 KONAMI CODE ACTIVATED! Dora is now a loan officer genius!');
        // Make Dora always succeed
        loanProblems.forEach(p => p.difficulty = 0.1);
    }
});
