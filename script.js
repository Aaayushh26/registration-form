const scriptURL = "YOUR_WEB_APP_URL";

const form = document.getElementById("registrationForm");
const responseMsg = document.getElementById("responseMsg");

form.addEventListener("submit", e => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(data),
  })
  .then(res => res.json())
  .then(data => {
    responseMsg.innerText = "✅ Registration Successful!";
    form.reset();
  })
  .catch(error => {
    responseMsg.innerText = "❌ Error submitting form.";
  });
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.innerText = "☀️";
  } else {
    themeToggle.innerText = "🌙";
  }
});
