/* ==========================================================
   CONFIG — PERSONALIZE YOUR BIRTHDAY SURPRISE HERE
   ========================================================== */
const CONFIG = {
  friendName: "Kylechoo",
  senderName: "Domi",
  birthdayMessage: "15 ka na mukha nga lang 12",
  decoyText: "Wala rito bobo!",
  birthdayLetter: `Dear [Kyle],

Happiest birthday! I hope matupad mo mga wish mo tsaka sana maging mabait ka na sakin kasi ang sungit mo lagi baluga ka naman.

Thank you for being such a wonderful friend nag enjoy ako sa daybreak lalo nung nagka kilala tayo.

Enjoy your special day. wag ka lagi mag pa gutom nag papa payat ka nga pero di naman dapat nag papa gutom. Baluga yarn? Sana mag meet na us yun lang mwamwa ka sakin. DI AKO MAALAM MAG WRITE NG LETTER OKAY NA TO

With love,
[Pinaka cute sa buong mundo domi😉]`
};

/* Flower intro */
const flowerIntro = document.getElementById("flowerIntro");
const flowerEnterButton = document.getElementById("flowerEnterButton");

flowerEnterButton.addEventListener("click", () => {
  flowerIntro.classList.add("flower-intro-hide");
  document.body.classList.remove("flower-opening");
  window.setTimeout(() => {
    flowerIntro.hidden = true;
  }, 850);
});

/* Main page interactions */
const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const continueButton = document.getElementById("continueButton");
const introMessage = document.getElementById("introMessage");
const letterTrigger = document.getElementById("letterTrigger");
const letterModal = document.getElementById("letterModal");
const closeModal = document.getElementById("closeModal");
const friendName = document.getElementById("friendName");
const senderName = document.getElementById("senderName");
const letterContent = document.getElementById("letterContent");
const tiles = document.querySelectorAll(".tile");

introMessage.textContent = CONFIG.birthdayMessage;
friendName.textContent = CONFIG.friendName;
senderName.textContent = CONFIG.senderName;
letterContent.textContent = CONFIG.birthdayLetter;

continueButton.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

tiles.forEach((tile, index) => {
  tile.querySelector(".tile-back").textContent = CONFIG.decoyText;
  tile.addEventListener("click", () => {
    if (tile.classList.contains("flipped")) return;
    tile.classList.add("flipped");
    tile.setAttribute("aria-label", `Mystery card ${index + 1}: ${CONFIG.decoyText}`);
  });
});

function openLetter() {
  letterModal.classList.remove("hidden");
  closeModal.focus();
  document.body.style.overflow = "hidden";
}

function hideLetter() {
  letterModal.classList.add("hidden");
  document.body.style.overflow = "";
  letterTrigger.focus();
}

letterTrigger.addEventListener("click", openLetter);
closeModal.addEventListener("click", hideLetter);

letterModal.addEventListener("click", (event) => {
  if (event.target === letterModal) hideLetter();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !letterModal.classList.contains("hidden")) {
    hideLetter();
  }
});
