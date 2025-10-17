const gameBoard = document.getElementById('game-board')
const movesEl = document.getElementById('moves')
const timeEl = document.getElementById('time')
const matchedEl = document.getElementById('matched')
const restartBtn = document.getElementById('restart-btn')
const winModal = document.getElementById('win-modal')
const playAgainBtn = document.getElementById('play-again-btn')
const finalMovesEl = document.getElementById('final-moves')
const finalTimeEl = document.getElementById('final-time')

const emojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎼']

let cards = []
let flippedCards = []
let matchedPairs = 0
let moves = 0
let gameStarted = false
let startTime = null
let timerInterval = null

function initGame() {
  gameBoard.innerHTML = ''
  cards = [...emojis, ...emojis]
  shuffleArray(cards)
  
  matchedPairs = 0
  moves = 0
  flippedCards = []
  gameStarted = false
  startTime = null
  
  movesEl.textContent = moves
  matchedEl.textContent = `${matchedPairs}/${emojis.length}`
  timeEl.textContent = '00:00'
  
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
  
  cards.forEach((emoji, index) => {
    const card = document.createElement('div')
    card.classList.add('card')
    card.dataset.emoji = emoji
    card.dataset.index = index
    
    card.innerHTML = `
      <div class="card-front">?</div>
      <div class="card-back">${emoji}</div>
    `
    
    card.addEventListener('click', () => flipCard(card))
    gameBoard.appendChild(card)
  })
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
}

function startTimer() {
  startTime = Date.now()
  timerInterval = setInterval(updateTimer, 1000)
}

function updateTimer() {
  const elapsed = Math.floor((Date.now() - startTime) / 1000)
  const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0')
  const seconds = (elapsed % 60).toString().padStart(2, '0')
  timeEl.textContent = `${minutes}:${seconds}`
}

function flipCard(card) {
  if (!gameStarted) {
    gameStarted = true
    startTimer()
  }
  
  if (flippedCards.length >= 2) return
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return
  
  card.classList.add('flipped')
  flippedCards.push(card)
  
  if (flippedCards.length === 2) {
    moves++
    movesEl.textContent = moves
    checkMatch()
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards
  const emoji1 = card1.dataset.emoji
  const emoji2 = card2.dataset.emoji
  
  if (emoji1 === emoji2) {
    card1.classList.add('matched')
    card2.classList.add('matched')
    matchedPairs++
    matchedEl.textContent = `${matchedPairs}/${emojis.length}`
    flippedCards = []
    
    if (matchedPairs === emojis.length) {
      setTimeout(showWinModal, 500)
    }
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped')
      card2.classList.remove('flipped')
      flippedCards = []
    }, 1000)
  }
}

function showWinModal() {
  clearInterval(timerInterval)
  finalMovesEl.textContent = moves
  finalTimeEl.textContent = timeEl.textContent
  winModal.classList.add('active')
}

function hideWinModal() {
  winModal.classList.remove('active')
}

restartBtn.addEventListener('click', () => {
  initGame()
})

playAgainBtn.addEventListener('click', () => {
  hideWinModal()
  initGame()
})

initGame()
