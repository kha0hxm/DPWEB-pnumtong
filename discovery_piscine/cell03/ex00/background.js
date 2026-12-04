const button = document.getElementById("change-color-btn");
const colorCodeText = document.getElementById("color-code");

function getRandomHexColor() {
  const randomInt = Math.floor(Math.random() * 0xffffff);
  return `#${randomInt.toString(16).padStart(6, "0")}`;
}

button.addEventListener("click", () => {
  const randomColor = getRandomHexColor();
  document.body.style.backgroundColor = randomColor;
  colorCodeText.textContent = `Current color: ${randomColor.toUpperCase()}`;
});
