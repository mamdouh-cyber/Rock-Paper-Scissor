// Game Variables
const choices = ['rock', 'paper', 'scissors'];
const choiceEmojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

const handEmojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

let playerScore = 0;
let computerScore = 0;
let tieScore = 0;

// DOM Elements
const gameButtons = document.querySelectorAll('.game-button');
const resetButton = document.getElementById('resetBtn');
const playerChoiceDisplay = document.getElementById('playerChoice');
const computerChoiceDisplay = document.getElementById('computerChoice');
const resultMessage = document.getElementById('resultMessage');
const playerScoreDisplay = document.getElementById('playerScore');
const computerScoreDisplay = document.getElementById('computerScore');
const tieScoreDisplay = document.getElementById('tieScore');
const playerHand = document.getElementById('playerHand');
const aiHand = document.getElementById('aiHand');

// Event Listeners
gameButtons.forEach(button => {
    button.addEventListener('click', playGame);
});

resetButton.addEventListener('click', resetGame);

// Main Game Function
function playGame(e) {
    const playerChoice = e.target.closest('.game-button').dataset.choice;
    
    // Add selected animation to button
    e.target.closest('.game-button').classList.add('selected');
    
    // Computer makes random choice
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    
    // Display choices with animation
    displayChoices(playerChoice, computerChoice);
    
    // Determine winner
    const result = determineWinner(playerChoice, computerChoice);
    
    // Update scores
    updateScores(result);
    
    // Display result
    displayResult(result);
    
    // Disable buttons during animation
    disableButtons(true);
    
    // Re-enable buttons after animation
    setTimeout(() => {
        disableButtons(false);
    }, 1500);
}

// Display player and computer choices with animation
function displayChoices(playerChoice, computerChoice) {
    // Clear previous animations
    playerHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    aiHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    
    // Trigger reflow to restart animation
    void playerHand.offsetWidth;
    void aiHand.offsetWidth;
    
    // Add shake animation while choosing
    playerHand.classList.add('shake-hand');
    aiHand.classList.add('shake-hand');
    
    // Animate hands cycling through choices
    let count = 0;
    const countInterval = setInterval(() => {
        const randomChoice = choices[Math.floor(Math.random() * choices.length)];
        const randomAiChoice = choices[Math.floor(Math.random() * choices.length)];
        playerHand.textContent = handEmojis[randomChoice];
        aiHand.textContent = handEmojis[randomAiChoice];
        count++;
        
        if (count > 8) {
            clearInterval(countInterval);
            
            playerHand.textContent = handEmojis[playerChoice];
            aiHand.textContent = handEmojis[computerChoice];
            
            playerHand.classList.remove('shake-hand');
            aiHand.classList.remove('shake-hand');
            
            // Add throw animations
            setTimeout(() => {
                playerHand.classList.add('throw');
                aiHand.classList.add('throw');
            }, 100);
            
            setTimeout(() => {
                playerHand.classList.add('active');
                aiHand.classList.add('active');
            }, 200);
        }
    }, 100);
}

// Determine winner logic
function determineWinner(player, computer) {
    if (player === computer) {
        return 'tie';
    }
    
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'win';
    }
    
    return 'lose';
}

// Update scores based on result
function updateScores(result) {
    if (result === 'win') {
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        animateScore(playerScoreDisplay);
    } else if (result === 'lose') {
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        animateScore(computerScoreDisplay);
    } else {
        tieScore++;
        tieScoreDisplay.textContent = tieScore;
        animateScore(tieScoreDisplay);
    }
}

// Animate score update
function animateScore(element) {
    element.style.animation = 'none';
    void element.offsetWidth; // Trigger reflow
    element.style.animation = 'scaleUp 0.5s ease';
    
    // Add a little pop effect
    element.parentElement.style.animation = 'none';
    void element.parentElement.offsetWidth;
    element.parentElement.style.animation = 'popEffect 0.4s ease';
}

// Add popEffect animation function
const style = document.createElement('style');
style.textContent = `
    @keyframes popEffect {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.15);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Display result message
function displayResult(result) {
    resultMessage.textContent = '';
    resultMessage.className = 'result-message';
    
    setTimeout(() => {
        if (result === 'win') {
            resultMessage.textContent = '🎉 You Win! 🎉';
            resultMessage.classList.add('win');
        } else if (result === 'lose') {
            resultMessage.textContent = '😢 You Lose! 😢';
            resultMessage.classList.add('lose');
        } else {
            resultMessage.textContent = '🤝 It\'s a Tie! 🤝';
            resultMessage.classList.add('tie');
        }
    }, 300);
}

// Disable/Enable buttons
function disableButtons(disabled) {
    gameButtons.forEach(button => {
        button.disabled = disabled;
    });
}

// Reset game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    tieScore = 0;
    
    playerScoreDisplay.textContent = '0';
    computerScoreDisplay.textContent = '0';
    tieScoreDisplay.textContent = '0';
    
    playerHand.textContent = '✋';
    aiHand.textContent = '✋';
    resultMessage.textContent = 'Make your move!';
    resultMessage.className = 'result-message';
    
    playerHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    aiHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    
    gameButtons.forEach(button => {
        button.classList.remove('selected');
    });
    
    disableButtons(false);
}

// Play next round without resetting scores
function playRound() {
    playerHand.textContent = '✋';
    aiHand.textContent = '✋';
    resultMessage.textContent = 'Make your move!';
    resultMessage.className = 'result-message';
    
    playerHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    aiHand.classList.remove('active', 'shake-hand', 'victory', 'throw');
    
    gameButtons.forEach(button => {
        button.classList.remove('selected');
    });
    
    disableButtons(false);
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
        resetGame();
    } else if (e.key === '1') {
        simulateButtonClick('rock');
    } else if (e.key === '2') {
        simulateButtonClick('paper');
    } else if (e.key === '3') {
        simulateButtonClick('scissors');
    }
});

// Helper function for keyboard shortcuts
function simulateButtonClick(choice) {
    const button = document.querySelector(`[data-choice="${choice}"]`);
    if (button && !button.disabled) {
        button.click();
    }
}
