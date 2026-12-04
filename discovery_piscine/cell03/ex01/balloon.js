const balloon = document.getElementById("balloon");

const INITIAL_SIZE = 200;
const MIN_SIZE = 200;
const MAX_SIZE_BEFORE_EXPLODE = 420;
const GROW_STEP = 10;
const SHRINK_STEP = 5;

const colors = ["red", "green", "blue"];

let size = INITIAL_SIZE;
let colorIndex = 0; // 0: red, 1: green, 2: blue

function renderBalloon() {
  balloon.style.width = `${size}px`;
  balloon.style.height = `${size}px`;
  balloon.style.backgroundColor = colors[colorIndex];
}

function resetBalloon() {
  size = INITIAL_SIZE;
  colorIndex = 0;
  renderBalloon();
}

balloon.addEventListener("click", () => {
  size += GROW_STEP;

  if (size > MAX_SIZE_BEFORE_EXPLODE) {
    resetBalloon();
    return;
  }

  colorIndex = (colorIndex + 1) % colors.length;
  renderBalloon();
});

balloon.addEventListener("mouseleave", () => {
  if (size > MIN_SIZE) {
    size = Math.max(MIN_SIZE, size - SHRINK_STEP);
  }

  colorIndex = (colorIndex - 1 + colors.length) % colors.length;
  renderBalloon();
});

renderBalloon();
