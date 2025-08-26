import "./style.css";
import { getData } from "./request";
import { updateMainUI } from "./updateUI";

const form = document.querySelector("form")!;
const input = document.querySelector("input")!;

getData("https://api.github.com/users/qodirovdeveloper")
  .then((data) => {
    if (data) updateMainUI(data);
  })
  .catch((error) => {
    console.log(error);
  });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = input.value.trim();

  if (username === "") {
    alert("Username kiriting!");
    return;
  }

  const data = await getData(`https://api.github.com/users/${username}`);
  if (data) {
    updateMainUI(data);
  } else {
    alert("Foydalanuvchi topilmadi!");
  }

  input.value = "";
});
