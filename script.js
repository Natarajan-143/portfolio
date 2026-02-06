const button = document.getElementById("toggleMode");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  button.innerText =
    button.innerText === "Dark Mode" ? "Light Mode" : "Dark Mode";
});
