"use strict";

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

const gameCards = [];

for (let i = 0; i < cardItems.length; i++) {
  gameCards.push(cardItems[i]);
  gameCards.push(cardItems[i]);
}

for (let i = gameCards.length - 1; i > 0; i--) {
  const randomIndex = Math.floor(Math.random() * (i + 1));

  const temp = gameCards[i];
  gameCards[i] = gameCards[randomIndex];
  gameCards[randomIndex] = temp;
}

document.addEventListener("DOMContentLoaded", () => {
  const cardGrid = document.getElementById("card-grid");

  for (let i = 0; i < gameCards.length; i++) {
    const cardItem = gameCards[i];

    const card = document.createElement("button");
    card.classList.add("card");
    card.type = "button";
    card.setAttribute("aria-label", "Flip card");
    card.setAttribute("aria-pressed", "false");

    const cardInner = document.createElement("span");
    cardInner.classList.add("card__inner");

    const cardFront = document.createElement("span");
    cardFront.classList.add("card__face", "card__front");
    cardFront.textContent = "?";

    const cardBack = document.createElement("span");
    cardBack.classList.add("card__face", "card__back");
    cardBack.textContent = cardItem.name;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);

    card.appendChild(cardInner);

    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
    });

    cardGrid.appendChild(card);
  }
});
