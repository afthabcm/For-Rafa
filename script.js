// --------------------------------------------------
// EDIT YOUR THREE STAR MEMORIES HERE
// --------------------------------------------------
// Put your pictures in a folder called "photos" beside index.html.
// Example: photo: "photos/school-day.jpg"
// Leave photo: "" for a text-only memory.
// In alt, briefly describe the picture.

const memories = [
  {
    title: "How it started",
    text: "I didnt knew this would be the start to something so great in my life and how this one car ride could change my life drastically but for the best🫠. Thanks for making me feel safe even when you didnt knew nothing of me . Forever greatful to him for letting us sit each other that day",
    photo: "1.jpeg",
    alt: ""
  },
  {
    title: "That one inside joke",
    text: "This still is the best day of my life and nothing could ever take that away from us 🫠 im forever greatful for that day and no matter what happens I'll always cherish it 🫠🤭 And still hoping for one more day like it 🫢🫣",
    photo: "2.jpeg",
    alt: ""
  },
  {
    title: "Something I wanted to tell you",
    text: "You came into my life when I was least expecting it and I was fucking tired of it too but still you just made me unlock all the locks which I put up willingly and you made me unlock it like a click I didnt even knew it yaaar🙃. It was like you just showed up and I opened it , we didnt propose we didnt had to wait for a reaction no nothing yaaar just like that we were what we are now 🫠. It still feels sooo magical to me that we of all people become a couple because how much 2 people can be opposite to every little detail we are that but still we just happened and its soo good to have you as mine 🫠💋💗",
    photo: "3.jpeg",
    alt: ""
  }
];

// Each pair is a star's position: [left percentage, top percentage].
const starPositions = [[20, 65], [48, 25], [80, 58]];
const foundStars = [];
let candleIsLit = false;

// Open the birthday cover.
function openCover() {
  const cover = document.getElementById("cover");

  document.getElementById("birthday-page").inert = false;
  cover.classList.add("open");
  cover.disabled = true;

  document.getElementById("candle").focus({ preventScroll: true });
  setTimeout(() => { cover.hidden = true; }, 800);
}

// First tap lights the candle. Second tap blows it out.
function tapCandle() {
  const candle = document.getElementById("candle");
  const flame = document.getElementById("flame");
  const wishText = document.getElementById("wishText");

  if (!candleIsLit) {
    candleIsLit = true;
    flame.hidden = false;
    wishText.textContent = "Make a wish… then tap the flame to blow it out.";
    candle.setAttribute("aria-label", "Blow out the candle");
    return;
  }

  flame.hidden = true;
  candle.disabled = true;
  candle.setAttribute("aria-label", "Birthday candle blown out");
  wishText.textContent = "Wish sent ✨ I left you a letter just below.";

  const shootingStar = document.createElement("span");
  shootingStar.className = "shooting-star";
  shootingStar.setAttribute("aria-hidden", "true");
  candle.parentElement.appendChild(shootingStar);

  setTimeout(() => {
    shootingStar.remove();
    document.getElementById("birthday-letter").hidden = false;
  }, 1100);
}

// Build the night sky once when the page loads.
function createStarGame() {
  const sky = document.getElementById("game-area");

  // Small white background stars.
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement("span");
    dot.className = "sky-dot";
    dot.style.left = Math.random() * 98 + "%";
    dot.style.top = Math.random() * 98 + "%";
    dot.style.animationDelay = Math.random() * -3 + "s";
    sky.appendChild(dot);
  }

  // Three pink stars that open memories.
  memories.forEach((memory, index) => {
    const star = document.createElement("button");
    star.type = "button";
    star.className = "memory-star";
    star.textContent = "✦";
    star.style.left = starPositions[index][0] + "%";
    star.style.top = starPositions[index][1] + "%";
    star.setAttribute("aria-label", "Discover memory " + (index + 1));
    star.setAttribute("aria-controls", "memory-card");

    star.onclick = () => showMemory(index, star);
    sky.appendChild(star);
  });
}

// Open a memory and connect newly discovered stars.
function showMemory(index, star) {
  const memory = memories[index];
  const photo = document.getElementById("memory-photo");

  document.getElementById("memory-title").textContent = memory.title;
  document.getElementById("memory-text").textContent = memory.text;
  document.getElementById("memory-card").hidden = false;

  photo.hidden = true;
  if (memory.photo) {
    photo.alt = memory.alt;
    photo.onload = () => { photo.hidden = false; };
    photo.onerror = () => { photo.hidden = true; };
    photo.src = memory.photo;
  } else {
    photo.removeAttribute("src");
  }

  // Tapping an old star reopens its memory without counting it twice.
  if (foundStars.includes(index)) return;

  foundStars.push(index);
  star.classList.add("found");
  star.setAttribute("aria-label", "Revisit " + memory.title);

  // Draw lines through the stars in the order they were found.
  const points = foundStars.map(starIndex => {
    return starPositions[starIndex].join(",");
  });

  const count = document.getElementById("star-count");

  if (foundStars.length === memories.length) {
    points.push(points[0]); // Close the constellation.
    count.textContent = "3 of 3 ✨ Tap any star to read its memory again.";
  } else {
    count.textContent = foundStars.length + " of 3 stars found";
  }

  document.getElementById("star-path").setAttribute("points", points.join(" "));
}

// Used by the second letter, the moon, and the final prayer.
function showSection(sectionId, button) {
  document.getElementById(sectionId).hidden = false;
  button.setAttribute("aria-expanded", "true");
}

createStarGame();