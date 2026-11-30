document.querySelectorAll(".poster-deck").forEach(deck => {
  const cards = Array.from(deck.querySelectorAll("figure"));
  let front = 0;
  function render() {
    cards.forEach((card, index) => {
      const depth = (index - front + cards.length) % cards.length;
      card.style.setProperty("--depth", depth);
      card.toggleAttribute("data-current-poster", depth === 0);
    });
    deck.querySelector("[aria-live]").textContent = (front + 1) + " / " + cards.length;
  }
  deck.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    front = (front + Number(button.dataset.step) + cards.length) % cards.length;
    render();
  }));
  render();
});