const button = document.getElementById("tipButton");
const tip = document.getElementById("tip");

button.addEventListener("click", () => {
  tip.hidden = !tip.hidden;
});
