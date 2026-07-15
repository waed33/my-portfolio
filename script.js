window.onload = function () {

  const btn = document.createElement("button");
  btn.innerText = "🌙 Dark Mode";

  btn.style.position = "fixed";
  btn.style.top = "20px";
  btn.style.right = "20px";
  btn.style.padding = "12px 18px";
  btn.style.border = "none";
  btn.style.borderRadius = "50px";
  btn.style.cursor = "pointer";
  btn.style.zIndex = "99999";

  // ✨ شكل أجمل
  btn.style.background = "#0077ff";
  btn.style.color = "white";
  btn.style.fontWeight = "bold";
  btn.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
  btn.style.transition = "0.3s ease";

  document.body.appendChild(btn);

  // hover effect
  btn.addEventListener("mouseover", () => {
    btn.style.transform = "scale(1.1)";
  });

  btn.addEventListener("mouseout", () => {
    btn.style.transform = "scale(1)";
  });

  // dark mode toggle
  btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      btn.innerText = "☀️ Light Mode";
      btn.style.background = "#ffcc00";
      btn.style.color = "#000";
    } else {
      btn.innerText = "🌙 Dark Mode";
      btn.style.background = "#0077ff";
      btn.style.color = "white";
    }
  });

};
document.querySelector("#booking form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("✅ Your appointment has been booked successfully!");
});