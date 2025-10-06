// Unlock main page
document.getElementById("enter-btn").addEventListener("click", function() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();

  if (name === "" || age === "") {
    alert("Please fill in both your name and age.");
    return;
  }

  document.getElementById("intro-page").style.display = "none";
  alert(`Welcome, ${name}! Enjoy learning about programming.`);
});

// Show info box for each topic
function showInfo(topicId) {
  const boxes = document.querySelectorAll(".info-box");
  boxes.forEach(box => box.style.display = "none");
  document.getElementById(topicId).style.display = "block";
}

// Feedback form
document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const feedback = document.getElementById("feedback").value.trim();

  if (feedback === "") {
    alert("Please write your feedback before submitting.");
    return;
  }

  alert("Thank you for your feedback!");
  document.getElementById("feedback").value = "";
});
