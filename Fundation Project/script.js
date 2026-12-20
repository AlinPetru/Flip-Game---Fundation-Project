'use strict'

document.addEventListener('DOMContentLoaded', () => {
  const card = document.querySelector('.card')

  card.addEventListener('click', () => {
    const isFlipped = card.classList.toggle('is-flipped')
    card.setAttribute('aria-pressed', String(isFlipped))
  })
})
