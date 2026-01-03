const body = document.body;
const greeting = document.getElementById("greeting");
const timeEl = document.getElementById("time");
const toggleBtn = document.getElementById("themeToggle");
const changeNameBtn = document.getElementById("changeName");

let userName = localStorage.getItem("userName");


if (!userName) {
  userName = prompt("What is your name?");
  if (userName) {
    localStorage.setItem("userName", userName);
  }
}


changeNameBtn.addEventListener("click", () => {
  const newName = prompt("Enter new name:");
  if (newName) {
    localStorage.setItem("userName", newName);
    userName = newName;
  }
});

function updatePage() {
  const now = new Date();
  const hour = now.getHours();
  const min = now.getMinutes().toString().padStart(2, "0");
  const sec = now.getSeconds().toString().padStart(2, "0");

 
  timeEl.innerText = `Time : ${hour}:${min}:${sec}`;

 
  let greetingText = "Hi, Welcome";
  if (userName) greetingText += ` ${userName}`;

  if (hour < 12) {
    greetingText += "\nGood Morning";
  } else if (hour < 18) {
    greetingText += "\nGood Afternoon";
  } else {
    greetingText += "\nGood Evening";
  }

  greeting.innerText = greetingText;

 
  if (hour >= 18 || hour < 6) {
    body.className = "dark";
    toggleBtn.innerText = "🌙";
  } else {
    body.className = "light";
    toggleBtn.innerText = "🌞";
  }
}

toggleBtn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.className = "dark";
    toggleBtn.innerText = "🌙";
  } else {
    body.className = "light";
    toggleBtn.innerText = "🌞";
  }
});


setInterval(updatePage, 1000);
updatePage();
