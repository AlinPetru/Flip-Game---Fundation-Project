"use strict";

// Temporary card data until the API integration is ready.
const cardItems = [
  {
    id: 1,
    name: "Apple",
    image_url: "images/apple.png",
    pair_key: "apple",
  },
  {
    id: 2,
    name: "Banana",
    image_url: "images/banana.png",
    pair_key: "banana",
  },
  {
    id: 3,
    name: "Strawberry",
    image_url: "images/strawberry.png",
    pair_key: "strawberry",
  },
  {
    id: 4,
    name: "Lemon",
    image_url: "images/lemon.png",
    pair_key: "lemon",
  },
  {
    id: 5,
    name: "Grapes",
    image_url: "images/grapes.png",
    pair_key: "grapes",
  },
  {
    id: 6,
    name: "Orange",
    image_url: "images/orange.png",
    pair_key: "orange",
  },
];

// Store the cards used on the game board.
const gameCards = [];

// Create two matching cards for each unique card item.
for (let i = 0; i < cardItems.length; i++) {
  gameCards.push(cardItems[i]);
  gameCards.push(cardItems[i]);
}

// Shuffle the cards using the Fisher-Yates algorithm.
for (let i = gameCards.length - 1; i > 0; i--) {
  const randomIndex = Math.floor(Math.random() * (i + 1));

  // Temporarily store a card to swap its position without losing it.
  const temp = gameCards[i];
  gameCards[i] = gameCards[randomIndex];
  gameCards[randomIndex] = temp;
}

// Wait until the HTML document is ready.
document.addEventListener("DOMContentLoaded", () => {
  // Select the game board container.
  const cardGrid = document.getElementById("card-grid");

  // Create a separate button for each card in the shuffled array.
  for (let i = 0; i < gameCards.length; i++) {
    const cardItem = gameCards[i];

    const card = document.createElement("button");
    card.classList.add("card");
    card.type = "button";
    card.setAttribute("aria-label", "Flip card");
    card.setAttribute("aria-pressed", "false");

    // Create the inner container used for the flip animation.
    const cardInner = document.createElement("span");
    cardInner.classList.add("card__inner");

    // Create the face-down side shown before the card is revealed.
    const cardFront = document.createElement("span");
    cardFront.classList.add("card__face", "card__front");
    cardFront.textContent = "?";

    // Create the revealed side with the fruit image.
    const cardBack = document.createElement("span");
    cardBack.classList.add("card__face", "card__back");

    const cardImage = document.createElement("img");
    cardImage.src = cardItem.image_url;
    cardImage.alt = cardItem.name;
    cardBack.appendChild(cardImage);

    // Assemble the card elements.
    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);

    card.appendChild(cardInner);

    // Flip the selected card and update its accessibility state.
    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
    });

    // Add the completed card to the game board.
    cardGrid.appendChild(card);
  }
});
