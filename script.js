// ====================================
// 1. SCROLL SMOOTH UNTUK NAVIGASI
// ====================================

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Scroll ke elemen dengan efek halus
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// 2. LOGIKA DASAR SLIDESHOW (Opsional)
//    Anda perlu menambahkan struktur HTML tambahan untuk ini
// ====================================

const slides = [
    { url: 'dekorasi-slide-1.jpg', title: 'Dekorasi Pernikahan Mewah' },
    { url: 'dekorasi-slide-2.jpg', title: 'Tenda Pesta Outdoor' },
    { url: 'dekorasi-slide-3.jpg', title: 'Pencahayaan Acara Korporat' }
];

let currentSlideIndex = 0;
const heroElement = document.querySelector('.hero-image');

function changeHeroSlide() {
    // Pastikan elemen hero ada
    if (!heroElement || slides.length === 0) return;

    // Ambil data slide saat ini
    const currentSlide = slides[currentSlideIndex];

    // Ganti gambar latar belakang
    heroElement.style.backgroundImage = `url('${currentSlide.url}')`;

    // Opsional: Anda bisa memperbarui teks di sini jika ada elemen <h2> dan <p>
    // heroElement.querySelector('h2').textContent = currentSlide.title;
    // heroElement.querySelector('p').textContent = 'Deskripsi baru berdasarkan slide...';

    // Maju ke slide berikutnya
    currentSlideIndex++;
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0; // Kembali ke awal
    }
}

// Jalankan fungsi changeHeroSlide setiap 5 detik (5000 milidetik)
// Catatan: Ini hanya akan berfungsi jika Anda sudah mengganti 'placeholder-hero.jpg'
// dengan gambar slide dari array di atas.
// setInterval(changeHeroSlide, 5000);

// Panggil sekali untuk memastikan slide pertama terisi
// changeHeroSlide();


// ====================================
// 3. VALIDASI FORM SEDERHANA (Opsional)
// ====================================
const contactForm = document.querySelector('#kontak form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        const nameInput = document.getElementById('name');
        const dateInput = document.getElementById('date');

        // Contoh: Memastikan Nama tidak kosong
        if (nameInput.value.trim() === '') {
            alert('Nama lengkap harus diisi!');
            e.preventDefault(); // Mencegah pengiriman form
        }

        // Di sini Anda bisa menambahkan validasi kompleks lainnya
        // Jika validasi sukses, biarkan e.preventDefault() tidak dipanggil
        // dan form akan terkirim ke action="/submit-form"
    });
}