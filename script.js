const form = document.getElementById("accessForm");
const overlay = document.getElementById("accessOverlay");
const formMessage = document.getElementById("formMessage");
const buyButton = document.getElementById("buyButton");
const ageNotice = document.getElementById("ageNotice");
const galleryStage = document.getElementById("galleryStage");
const galleryTitle = document.getElementById("galleryTitle");
const gallerySubtitle = document.getElementById("gallerySubtitle");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
const movingButton = document.getElementById("movingButton");
const movingZone = document.querySelector(".moving-zone");
let activeGalleryIndex = 0;

const images = [
  { src: "img/Cerezo.jpg", name: "Cerezo" },
  { src: "img/Nogal.jpg", name: "Nogal" },
  { src: "img/Olivo.jpg", name: "Olivo" },
  { src: "img/Palmera.jpg", name: "Palmera" },
  { src: "img/Pino.jpg", name: "Pino" },
];
const galleryNamesText = images.map((image) => image.name).join(" · ");

function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }

  return age;
}

function isValidGmail(email) {
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  return gmailRegex.test(email);
}

function updatePurchaseAccess(age) {
  if (age < 18) {
    buyButton.disabled = true;
    buyButton.title = "No disponible para menores de 18";
    ageNotice.textContent =
      "Eres menor de 18: puedes ver todo el contenido, pero no puedes comprar.";
    return;
  }

  buyButton.disabled = false;
  buyButton.title = "";
  ageNotice.textContent = "Eres mayor de edad: puedes ver y comprar.";
}

function renderGallery() {
  galleryStage.innerHTML = "";

  images.forEach((image, index) => {
    const card = document.createElement("article");
    card.className = "gallery-item";
    card.dataset.index = String(index);

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.name;

    card.appendChild(img);
    galleryStage.appendChild(card);
  });

  updateGalleryView();
}

function updateGalleryView() {
  const cards = galleryStage.querySelectorAll(".gallery-item");
  const total = images.length;

  cards.forEach((card, index) => {
    const isActive = index === activeGalleryIndex;
    const isLeft = (activeGalleryIndex - 1 + total) % total === index;
    const isRight = (activeGalleryIndex + 1) % total === index;

    if (isActive) {
      card.style.opacity = "1";
      card.style.zIndex = "3";
      card.style.transform = "translate(-50%, -50%) scale(1) translateY(0)";
      return;
    }

    if (isLeft) {
      card.style.opacity = "0.88";
      card.style.zIndex = "2";
      card.style.transform =
        "translate(-50%, -50%) translateX(-34%) translateY(-18%) scale(0.78)";
      return;
    }

    if (isRight) {
      card.style.opacity = "0.88";
      card.style.zIndex = "2";
      card.style.transform =
        "translate(-50%, -50%) translateX(34%) translateY(-18%) scale(0.78)";
      return;
    }

    card.style.opacity = "0";
    card.style.zIndex = "1";
    card.style.transform = "translate(-50%, -50%) scale(0.62)";
  });

  galleryTitle.textContent = images[activeGalleryIndex].name;
  gallerySubtitle.textContent = galleryNamesText;
}

function nextGallery() {
  activeGalleryIndex = (activeGalleryIndex + 1) % images.length;
  updateGalleryView();
}

function prevGallery() {
  activeGalleryIndex = (activeGalleryIndex - 1 + images.length) % images.length;
  updateGalleryView();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const birthDate = form.birthDate.value;

  if (!name) {
    formMessage.textContent = "Introduce tu nombre.";
    return;
  }

  if (!isValidGmail(email)) {
    formMessage.textContent = "Introduce un Gmail valido.";
    return;
  }

  if (!birthDate) {
    formMessage.textContent = "Selecciona tu fecha de nacimiento.";
    return;
  }

  const age = calculateAge(birthDate);
  if (age < 0 || age > 120) {
    formMessage.textContent = "La fecha de nacimiento no es valida.";
    return;
  }

  updatePurchaseAccess(age);
  overlay.classList.add("hidden");
});

buyButton.addEventListener("click", () => {
  if (buyButton.disabled) return;
  alert("Compra simulada: pronto podras comprar arboles desde aqui.");
});

galleryNext.addEventListener("click", nextGallery);
galleryPrev.addEventListener("click", prevGallery);

renderGallery();
