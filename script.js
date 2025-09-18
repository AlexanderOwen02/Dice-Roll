function rollDice() {
  // Random numbers (1–6)
  let random1 = Math.floor(Math.random() * 6) + 1;
  let random2 = Math.floor(Math.random() * 6) + 1;

  // Update dice images
  document.querySelector(".img1").setAttribute("src", "dice" + random1 + ".png");
  document.querySelector(".img2").setAttribute("src", "dice" + random2 + ".png");

  // Show winner text
  let title = document.getElementById("title");
  if (random1 > random2) {
    title.textContent = "Player 1 Wins!";
  } else if (random2 > random1) {
    title.textContent = "Player 2 Wins!";
  } else {
    title.textContent = "It's a Draw!";
  }
}
