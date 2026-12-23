"use strict";

// Your deployed backend API
const API_URL = "https://flip-game-backend.onrender.com/api/cards";

document.addEventListener("DOMContentLoaded", () => {
  const gameBoard = document.querySelector("#game-board");

  let flippedCards = [];
  let lockBoard = false;

  // Fetch cards from the database
  async function loadCards() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch cards");
      }

      const fruits = await response.json();

      // Duplicate each fruit to create pairs
      const cards = [...fruits, ...fruits];

      // Shuffle the cards
      cards.sort(() => Math.random() - 0.5);

      // Create the cards on the page
      createCards(cards);
    } catch (error) {
      console.error("Error loading cards:", error);
      gameBoard.textContent = "Could not load cards. Please try again.";
    }
  }

  // Generate card HTML
  function createCards(cards) {
    gameBoard.innerHTML = "";

    cards.forEach((fruit) => {
      const card = document.createElement("button");
      card.classList.add("card");
      card.type = "button";
      card.setAttribute("aria-label", "Flip card");
      card.setAttribute("aria-pressed", "false");

      card.innerHTML = `
        <span class="card__inner">
          <span class="card__face card__front">?</span>
          <span class="card__face card__back">
            <img src="${fruit.image_url}" alt="${fruit.name}">
          </span>
        </span>
      `;

      // Store the matching key
      card.dataset.pair = fruit.pair_key;

      card.addEventListener("click", () => flipCard(card));

      gameBoard.appendChild(card);
    });
  }

  // Flip a card
  function flipCard(card) {
    if (
      lockBoard ||
      card.classList.contains("is-flipped") ||
      card.classList.contains("is-matched")
    ) {
      return;
    }

    card.classList.add("is-flipped");
    card.setAttribute("aria-pressed", "true");

    flippedCards.push(card);

    if (flippedCards.length === 2) {
      checkMatch();
    }
  }

  // Check whether two cards match
  function checkMatch() {
    const [firstCard, secondCard] = flippedCards;

    if (firstCard.dataset.pair === secondCard.dataset.pair) {
      firstCard.classList.add("is-matched");
      secondCard.classList.add("is-matched");

      flippedCards = [];
    } else {
      lockBoard = true;

      setTimeout(() => {
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");

        firstCard.setAttribute("aria-pressed", "false");
        secondCard.setAttribute("aria-pressed", "false");

        flippedCards = [];
        lockBoard = false;
      }, 1000);
    }
  }

  // Start the game
  loadCards();
});
