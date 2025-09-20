const learnMoreBtn = document.getElementById("learnMoreBtn");
const messageBox = document.getElementById("messageBox");
const closeBtn = document.getElementById("closeBtn");

// Show with animation
learnMoreBtn.addEventListener("click", () => {
  messageBox.classList.add("show");
});

// Hide with animation
closeBtn.addEventListener("click", () => {
  messageBox.classList.remove("show");
});