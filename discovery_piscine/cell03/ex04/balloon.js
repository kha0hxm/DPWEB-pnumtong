$(function () {
  const $balloon = $("#balloon");

  const INITIAL_SIZE = 200;
  const MIN_SIZE = 200;
  const MAX_SIZE_BEFORE_EXPLODE = 420;
  const GROW_STEP = 10;
  const SHRINK_STEP = 5;
  const colors = ["red", "green", "blue"];

  let size = INITIAL_SIZE;
  let colorIndex = 0;

  function renderBalloon() {
    $balloon.css({
      width: `${size}px`,
      height: `${size}px`,
      "background-color": colors[colorIndex]
    });
  }

  function resetBalloon() {
    size = INITIAL_SIZE;
    colorIndex = 0;
    renderBalloon();
  }

  $balloon.on("click", function () {
    size += GROW_STEP;

    if (size > MAX_SIZE_BEFORE_EXPLODE) {
      resetBalloon();
      return;
    }

    colorIndex = (colorIndex + 1) % colors.length;
    renderBalloon();
  });

  $balloon.on("mouseleave", function () {
    if (size > MIN_SIZE) {
      size = Math.max(MIN_SIZE, size - SHRINK_STEP);
    }

    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    renderBalloon();
  });

  renderBalloon();
});
