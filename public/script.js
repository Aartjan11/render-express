const audioPlayer = document.getElementById("main-audio");
const stationButtons = document.querySelectorAll(".station-buttons button");

stationButtons.forEach(button => {
  button.addEventListener("click", () => {
    const streamUrl = button.getAttribute("data-stream");
    audioPlayer.src = streamUrl;
    audioPlayer.play();

    // Active class voor knop
    stationButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
  });
});
