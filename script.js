// Toggle card extra info
function toggle(card) {
  let extra = card.querySelector(".extra");
  extra.style.display = extra.style.display === "block" ? "none" : "block";
}

// Quiz
function startQuiz() {
  let answer = prompt("Is it safe to use your phone while riding? (yes/no)");
  if (answer.toLowerCase() === "no") {
    document.getElementById("result").innerHTML = "✅ Correct! Stay focused while riding.";
  } else {
    document.getElementById("result").innerHTML = "❌ Wrong! Never use your phone while riding.";
  }
}

// Back to top button
window.onscroll = function() {
  let btn = document.getElementById("topBtn");
  if (document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}