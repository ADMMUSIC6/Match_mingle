document.querySelectorAll('.toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const answer = toggle.nextElementSibling;
    const arrow = toggle.querySelector('.downer');

    if (answer.style.display === "none" || answer.style.display === "") {
      answer.style.display = "block";
      arrow.classList.add("rotate");
    } else {
      answer.style.display = "none";
      arrow.classList.remove("rotate");
    }
  });
});

function Show_nav(){
  document.getElementById("Responsive-nav").style.display="block";
  document.getElementById("Menu").style.display="none";
  document.getElementById("Close").style.display="block";
}
function Hide_nav(){
  document.getElementById("Responsive-nav").style.display="none";
  document.getElementById("Menu").style.display="block";
  document.getElementById("Close").style.display="none";
}

// Set Valentine's Day date
const valentineDate = new Date("February 14, 2026 00:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const diff = valentineDate - now;

  if (diff <= 0) {
    clearInterval(timer);
    document.querySelector(".valentine-timer").innerHTML =
      "💘 Valentine’s Day Offer is LIVE! 💘";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
  document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");

}, 1000);
