$(function () {
  function getRandomHexColor() {
    const randomInt = Math.floor(Math.random() * 0xffffff);
    return `#${randomInt.toString(16).padStart(6, "0")}`;
  }

  $("#change-color-btn").on("click", function () {
    const randomColor = getRandomHexColor();
    $("body").css("background-color", randomColor);
    $("#color-code").text(`Current color: ${randomColor.toUpperCase()}`);
  });
});
