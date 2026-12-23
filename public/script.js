"use strict";

// Backend API address.
const API_URL = "https://flip-game-backend.onrender.com/api/cards";

// Wait until the HTML document is ready.
document.addEventListener("DOMContentLoaded", async () => {
  const cardGrid = document.getElementById("card-grid");

  // Create the loading message outside the card grid.
  const loadingMessage = document.createElement("p");
  loadingMessage.textContent = "Loading cards...";
  cardGrid.parentElement.insertBefore(loadingMessage, cardGrid);

  try {
    // 1. Request card data from the backend.
    const response = await fetch(API_URL);

    // Check whether the request was successful.
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // 2. Convert the response into JavaScript data.
    const cardItems = await response.json();

    // Remove the loading message after receiving the data.
    loadingMessage.remove();

    // 3. Create two copies of every card.
    const gameCards = [];

    for (let i = 0; i < cardItems.length; i++) {
      gameCards.push({ ...cardItems[i] });
      gameCards.push({ ...cardItems[i] });
    }

    // 4. Shuffle the cards using Fisher-Yates.
    for (let i = gameCards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));

      const temp = gameCards[i];
      gameCards[i] = gameCards[randomIndex];
      gameCards[randomIndex] = temp;
    }

    // Store and display the number of card reveals.
    let revealCount = 0;
    const revealDisplay = document.getElementById("reveal-count");

    // Store elapsed time and track whether the timer has started.
    let elapsedSeconds = 0;
    let timerStarted = false;
    const timerDisplay = document.getElementById("timer");

    // Store the currently revealed cards.
    let flippedCards = [];

    // 5. Create and display each card.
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

      const cardImage = document.createElement("img");
      cardImage.src = cardItem.image_url;
      cardImage.alt = cardItem.name;
      cardBack.appendChild(cardImage);

      cardInner.appendChild(cardFront);
      cardInner.appendChild(cardBack);
      card.appendChild(cardInner);

      // Card click functionality.
      card.addEventListener("click", () => {
        if (flippedCards.length === 2) {
          return;
        }

        // Start timer on the first card click.
        if (timerStarted === false) {
          timerStarted = true;

          setInterval(() => {
            elapsedSeconds = elapsedSeconds + 1;
            timerDisplay.textContent = elapsedSeconds;
          }, 1000);
        }

        const isFlipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(isFlipped));

        if (isFlipped) {
          revealCount = revealCount + 1;
          revealDisplay.textContent = revealCount;
          flippedCards.push(card);
        } else {
          const cardIndex = flippedCards.indexOf(card);
          flippedCards.splice(cardIndex, 1);
        }

        // Automatically close both cards after two seconds.
        if (flippedCards.length === 2) {
          setTimeout(() => {
            for (let i = 0; i < flippedCards.length; i++) {
              flippedCards[i].classList.remove("is-flipped");
              flippedCards[i].setAttribute("aria-pressed", "false");
            }

            flippedCards = [];
          }, 2000);
        }
      });

      cardGrid.appendChild(card);
    }
  } catch (error) {
    console.error("Failed to load cards:", error);

    loadingMessage.remove();
    cardGrid.textContent = "Unable to load cards. Please try again later.";
  }
});
