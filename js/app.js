const mouth = document.querySelector("#mouth");
const emotions = document.querySelectorAll(
  ".ratings-container .rating-container"
);

function changeMouth(e) {
  mouth.classList.remove("bad-mouth", "okay-mouth", "good-mouth");
  const chosenEmotion = e.target.id;
  switch (chosenEmotion) {
    case "bad":
      mouth.classList.add("bad-mouth");
      break;
    case "okay":
      mouth.classList.add("okay-mouth");
      break;
    case "good":
      mouth.classList.add("good-mouth");
      break;
  }
}

emotions.forEach((emotion) => addEventListener("click", changeMouth));
