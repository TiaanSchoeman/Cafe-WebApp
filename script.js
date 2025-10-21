let selectedCoffee = null;
let selectedSweetness = null;

const coffeeCards = document.querySelectorAll(".coffee-card");
const sweetnessBtns = document.querySelectorAll(".sweetness-btn");
const resultDiv = document.getElementById("orderResult");
const submitBtn = document.getElementById("submitOrder");

coffeeCards.forEach(card => {
  card.addEventListener("click", () => {
    coffeeCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    selectedCoffee = card.dataset.coffee;
  });
});

sweetnessBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    sweetnessBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSweetness = btn.dataset.sweetness;
  });
});

submitBtn.addEventListener("click", () => {
  if (!selectedCoffee || !selectedSweetness) {
    resultDiv.style.display = "block";
    resultDiv.textContent = "Please select both your coffee and sweetness level!";
    return;
  }

  const today = new Date();
  const day = today.getDay();
  const isWeekday = day >= 1 && day <= 5;
  const discountMessage = isWeekday ? "🎉 Weekday Special: 10% off your order!" : "Enjoy your weekend treat!";

  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    You ordered a <b>${selectedCoffee}</b> with <b>${selectedSweetness}</b> sweetness. ☕<br>
    <span style="color:#f9d4b4;">${discountMessage}</span>
  `;
});
