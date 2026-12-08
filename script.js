function updateTotal() {
  let total = 0;

  for (const card of document.querySelectorAll(".card")) {
    const price = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = Number(card.querySelector(".quantity").textContent);
    total += price * quantity;
  }

  document.querySelector(".total").textContent = total + " $";
}

for (const card of document.querySelectorAll(".card")) {
  const quantity = card.querySelector(".quantity");

  card.querySelector(".fa-plus-circle").addEventListener("click", () => {
    quantity.textContent = Number(quantity.textContent) + 1;
    updateTotal();
  });

  card.querySelector(".fa-minus-circle").addEventListener("click", () => {
    quantity.textContent = Math.max(0, Number(quantity.textContent) - 1);
    updateTotal();
  });

  card.querySelector(".fa-trash-alt").addEventListener("click", () => {
    card.remove();
    updateTotal();
  });

  card.querySelector(".fa-heart").addEventListener("click", (event) => {
    const heart = event.target;
    heart.style.color = heart.style.color === "red" ? "black" : "red";
  });
}