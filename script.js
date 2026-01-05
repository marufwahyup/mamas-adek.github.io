document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const openBtn = document.getElementById("openBtn");
    const opening = document.getElementById("opening");
    const content = document.getElementById("content");
    const music = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");
    const themeToggle = document.getElementById("themeToggle");

    /* OPEN UNDANGAN */
    openBtn.addEventListener("click", () => {
        opening.style.display = "none";
        content.classList.remove("hidden");
        music.volume = 0.5;
        music.play();
        musicToggle.innerText = "🔊";
    });

    /* MUSIC TOGGLE */
    let playing = false;
    musicToggle.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicToggle.innerText = "🔊";
        } else {
            music.pause();
            musicToggle.innerText = "🔈";
        }
    });

    /* DARK MODE */
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        themeToggle.innerText = body.classList.contains("dark") ? "☀️" : "🌙";
    });

    /* FADE-IN SCROLL */
    const faders = document.querySelectorAll(".fade");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    faders.forEach(fade => observer.observe(fade));
});

/* COUNTDOWN AKAD */
const akadDate = new Date("2026-12-08T08:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = akadDate - now;

    if (distance < 0) return;

    document.getElementById("days").innerText =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("minutes").innerText =
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("seconds").innerText =
        Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

/* COPY REKENING */
function copyRek(id) {
    const text = document.getElementById(id).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("Nomor rekening berhasil disalin");
    });
}

/* NAMA TAMU OTOMATIS */
const urlParams = new URLSearchParams(window.location.search);
const guest = urlParams.get("to");

if (guest) {
    const cleanName = decodeURIComponent(guest.replace(/\+/g, " "));
    document.getElementById("guestName").innerText = cleanName;
}

/* AUTO ISI NAMA TAMU DARI URL */
const params = new URLSearchParams(window.location.search);
const guestName = params.get("to");

if (guestName) {
    const cleanName = decodeURIComponent(guestName.replace(/\+/g, " "));

    // Hero text
    const guestText = document.getElementById("guestName");
    if (guestText) guestText.innerText = cleanName;

    // Auto-fill RSVP
    const namaInput = document.querySelector("#rsvpForm input[name='nama']");
    if (namaInput) namaInput.value = cleanName;
}

/* LINK SHARE WHATSAPP */
const waBtn = document.getElementById("waShare");

if (waBtn) {
    const baseURL = window.location.origin + window.location.pathname;

    const shareName = guestName
        ? encodeURIComponent(guestName.replace(/\+/g, " "))
        : "";

    const waText = `Assalamu’alaikum Wr. Wb.%0A
Dengan hormat,%0A
Kami mengundang Bapak/Ibu/Saudara/i ${shareName || "Tamu Undangan"} 
untuk menghadiri pernikahan kami.%0A%0A
Silakan buka undangan melalui link berikut:%0A
${baseURL}?to=${shareName}`;

    waBtn.href = `https://wa.me/?text=${waText}`;
}

/* SEMBUNYIKAN SHARE WA SAAT OPENING */
const openingLayer = document.getElementById("opening");

if (waBtn && openingLayer) {
    waBtn.style.display = "none";

    document.getElementById("openBtn").addEventListener("click", () => {
        waBtn.style.display = "inline-block";
    });
}
/* PARALLAX SCROLL EFFECT */
window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    document.body.style.backgroundPositionY = `${scrolled * 0.3}px`;
});

/* GALLERY LIGHTBOX */
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.querySelector(".lightbox .close");

galleryItems.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

closeLightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

/* MOBILE SWIPE SUPPORT */
let currentIndex = 0;
const images = Array.from(document.querySelectorAll(".gallery-item"));

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        openLightbox(img.src);
    });
});

function openLightbox(src) {
    lightbox.style.display = "flex";
    lightboxImg.src = src;
}

let startX = 0;

lightbox.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextImage();
    if (endX - startX > 50) prevImage();
});

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

