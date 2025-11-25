// Navbar
// Ambil semua dropdown di navbar
const dropdowns = document.querySelectorAll('.container-menu-item-dropdown');

dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector('.menu-item-dropdown');

    // Klik tombol dropdown → toggle aktif
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        // Tutup semua dropdown lain dulu
        dropdowns.forEach((other) => {
            if (other !== dropdown) other.classList.remove('active');
        });
        // Toggle dropdown yang diklik
        dropdown.classList.toggle('active');
    });
});

// Klik di luar semua dropdown → tutup semuanya
document.addEventListener('click', (e) => {
    dropdowns.forEach((dropdown) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
});

// ===== Swiper Animation (Custom Gojek Style) =====
const swiperContainer = document.querySelector('.container-swipper-animation-content');
const slides = document.querySelectorAll('.animation-content');
const nextBtn = document.querySelector('.swipper-button-next');
const prevBtn = document.querySelector('.swipper-button-prev');
const dots = document.querySelectorAll('.animation-control .items');

let currentIndex = 0;
const totalSlides = slides.length;
let visibleSlides;
let slideWidth; // width + margin-right

// jumlah konten berdasarkan layar
function getVisibleSlides() {
    if (window.innerWidth <= 450) return 1; // Mobile
    if (window.innerWidth <= 920) return 2; // tablet
    return 3; // desktop
}

// hitung ulang ukuran slide
function refreshSwiper() {
    visibleSlides = getVisibleSlides();
    slideWidth = slides[0].offsetWidth + 20; // width + margin-right
    updateSwiper();
}

function updateSwiper() {
    // Geser container berdasarkan index aktif
    swiperContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

    // Update dot aktif
    dots.forEach(dot => dot.classList.remove('active'));
    const activeDot = dots[currentIndex];
    if (activeDot) activeDot.classList.add('active');
}

// Tombol next
nextBtn.addEventListener('click', () => {
    // Cegah geser melewati batas kanan
    if (currentIndex < totalSlides - visibleSlides) {
        currentIndex++;
    } else {
        // Kalau mau looping, aktifkan ini:
        // currentIndex = 0;
    }
    updateSwiper();
});

// Tombol prev
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        // Kalau mau looping kiri ke kanan juga:
        // currentIndex = totalSlides - visibleSlides;
    }
    updateSwiper();
});

// Klik dot (accordion)
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        if (index >= 0 && index <= totalSlides - visibleSlides) {
            currentIndex = index;
            updateSwiper();
        }
    });
});

// responsive saat resize layar
window.addEventListener('resize', refreshSwiper);

// Inisialisasi
updateSwiper();
dots[0].classList.add('active');

refreshSwiper();
dots[0].classList.add('active');






// ===== Swipper animation content 6 tablet===== //
const swiperContainer6 = document.querySelector('.container-content-6');
const slides6 = document.querySelectorAll('.item-content-6');
const nextBtn6 = document.querySelector('.swipper-button-next-content-6');
const prevBtn6 = document.querySelector('.swipper-button-prev-content-6');
const dots6 = document.querySelectorAll('.animation-control-content-6 .items');

let currentIndex6 = 0;
const totalSlides6 = slides6.length;
const visibleSlides6 = 2;
const slideWidth6 = slides6[0].offsetWidth + 30; // width + margin-right

function updateSwiper6() {
    // Geser container berdasarkan index aktif
    swiperContainer6.style.transform = `translateX(-${currentIndex6 * slideWidth6}px)`;
    // Update dot aktif
    dots6.forEach(dot => dot.classList.remove('active'));
    const activeDot = dots6[currentIndex6];
    if (activeDot) activeDot.classList.add('active');
}

// Tombol next
nextBtn6.addEventListener('click', () => {
    // Cegah geser melewati batas kanan     
    if (currentIndex6 < totalSlides6 - visibleSlides6) {
        currentIndex6++;
    } else {
        // Kalau mau looping, aktifkan ini:
        // currentIndex6 = 0;
    }

    updateSwiper6();
});
// Tombol prev
prevBtn6.addEventListener('click', () => {
    if (currentIndex6 > 0) {
        currentIndex6--;
    } else {
        // Kalau mau looping kiri ke kanan juga:
        // currentIndex6 = totalSlides6 - visibleSlides6;
    }
    updateSwiper6();
});
// Klik dot (accordion)
dots6.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        if (index >= 0 && index <= totalSlides6 - visibleSlides6) {
            currentIndex6 = index;
            updateSwiper6();
        }
    });
});

// Inisialisasi
updateSwiper6();
dots6[0].classList.add('active');


// ===== Swipper animation content 4 mobile===== //
const swiperContainer4 = document.querySelector('.container-content-4');
const slides4 = document.querySelectorAll('#item-content-4');
const nextBtn4 = document.querySelector('.swipper-button-next-content-4');
const prevBtn4 = document.querySelector('.swipper-button-prev-content-4');
const dots4 = document.querySelectorAll('.animation-control-content-4 .items');

let currentIndex4 = 0;
const totalSlides4 = slides4.length;
const visibleSlides4 = 1;
const slideWidth4 = slides4[0].offsetWidth + 20; // width + margin-right

function updateSwiper4() {
    // Geser container berdasarkan index aktif
    swiperContainer4.style.transform = `translateX(-${currentIndex4 * slideWidth4}px)`;
    // Update dot aktif
    dots4.forEach(dot => dot.classList.remove('active'));
    const activeDot = dots4[currentIndex4];
    if (activeDot) activeDot.classList.add('active');
}

// Tombol next
nextBtn4.addEventListener('click', () => {
    // Cegah geser melewati batas kanan
    if (currentIndex4 < totalSlides4 - visibleSlides4) {
        currentIndex4++;
    } else {
        // Kalau mau looping, aktifkan ini:
        // currentIndex4 = 0;
    }
    updateSwiper4();
});

// Tombol prev
prevBtn4.addEventListener('click', () => {
    if (currentIndex4 > 0) {
        currentIndex4--;
    } else {
        // Kalau mau looping kiri ke kanan juga:
        // currentIndex4 = totalSlides4 - visibleSlides4;
    }
    updateSwiper4();
});

// Klik dot (accordion)
dots4.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        if (index >= 0 && index <= totalSlides4 - visibleSlides4) {
            currentIndex4 = index;
            updateSwiper4();
        }
    });
});

// Inisialisasi
updateSwiper4();
dots4[0].classList.add('active');


