const cards = [
  "🐶",
  "🐸",
  "🦊",
  "🐱",
  "🐼",
  "🐶",
  "🐵",
  "🦊",
  "🐱",
  "🐵",
  "🐸",
  "🐼",
];

const info = document.getElementById("info");
const table = document.getElementById("table");

let firstIndex = null;
let secondIndex = null;
let pairs = 0;
let locked = false;

let matched = Array(cards.length).fill(false);

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const shuffledCards = shuffle([...cards]);

function flip(index) {
  if (locked) return;

  if (index === firstIndex) return;

  if (matched[index]) return;

  const card = document.getElementById("card" + index);

  if (firstIndex === null) {
    firstIndex = index;
    card.textContent = shuffledCards[index];
    return;
  }

  secondIndex = index;
  card.textContent = shuffledCards[index];

  if (shuffledCards[firstIndex] === shuffledCards[secondIndex]) {
    matched[firstIndex] = true;
    matched[secondIndex] = true;

    pairs++;

    info.textContent = "Олсон хос: " + pairs + " / 6";

    firstIndex = null;
    secondIndex = null;

    if (pairs === 6) {
      locked = true;
      table.textContent = "🧠 Memory Game тоглоомд та хожлоо! Баяр хүргэе!";
    }
  } else {
    locked = true;
    setTimeout(hideCard, 1000);
  }
}

function hideCard() {
  const firstCard = document.getElementById("card" + firstIndex);

  const secondCard = document.getElementById("card" + secondIndex);

  firstCard.textContent = "❓";
  secondCard.textContent = "❓";

  firstIndex = null;
  secondIndex = null;
  locked = false;
}

function showCardsPreview() {
  if (locked || pairs === 6) return;

  locked = true;

  for (let i = 0; i < shuffledCards.length; i++) {
    const card = document.getElementById("card" + i);
    card.textContent = shuffledCards[i];
  }

  setTimeout(() => {
    for (let i = 0; i < shuffledCards.length; i++) {
      const card = document.getElementById("card" + i);

      if (!matched[i]) {
        card.textContent = "❓";
      }
    }

    locked = false;
  }, 3000);
}

function memory() {
  pairs = 0;
  firstIndex = null;
  secondIndex = null;
  locked = false;

  matched = Array(cards.length).fill(false);

  shuffle(shuffledCards);

  table.textContent = "🧠 Memory Game";
  info.textContent = "Олсон хос: 0 / 6";

  for (let i = 0; i < shuffledCards.length; i++) {
    const card = document.getElementById("card" + i);
    card.textContent = "❓";
  }
}
