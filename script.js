const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const proposalBox = document.getElementById("proposalBox");
const finalScreen = document.getElementById("finalScreen");
const message = document.getElementById("message");
const music = document.getElementById("music");
const callBtn = document.getElementById("callBtn");

const noMessages = [
  "Are you sure? 🥺",
  "Laadoo please 😭",
  "Think again ❤️",
  "My heart says YES 💔",
  "I won’t accept no 🙈"
];

let noIndex = 0;

/* NO button */
noBtn.addEventListener("click", () => {
  noBtn.innerText = noMessages[noIndex % noMessages.length];
  noIndex++;

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  let size = parseFloat(getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = size + 4 + "px";
});

/* YES button */
yesBtn.addEventListener("click", () => {
  proposalBox.style.display = "none";
  finalScreen.style.display = "block";

  music.play().catch(() => {});

  const text = `My baby girl ♥️

I love you —
and I will love you till the very last breath of my life,
and even beyond that.

I see our beautiful future together:
a happy family,
a peaceful home,
two lovely kids,
and countless moments of love and laughter. 😍

I don’t want this marriage to stay in imagination.
I want us to walk together in the real world 🌍

From every cell of my body 💖

"I love you, my future wife ♥️"

If you truly want to marry me,
call me now:

📞 +91 8373038184

Forever yours,
Your hubby 😁`;

  message.innerHTML = "";
  let i = 0;

  const typing = setInterval(() => {
    const char = text.charAt(i);
    message.innerHTML += char === "\n" ? "<br>" : char;
    i++;

    if (i >= text.length) {
      clearInterval(typing);
      callBtn.style.display = "inline-block";
    }
  }, 35);

  /* Floating hearts */
  setInterval(() => {
    const heart = document.createElement("div");
    heart.innerText = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = "22px";
    heart.style.animation = "float 4s linear";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }, 300);
});
