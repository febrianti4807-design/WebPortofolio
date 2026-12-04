
// Menampilkan pesan ketika tombol Explore More diklik
document.querySelectorAll('a[href="#about"]').forEach(function(button) {
    button.addEventListener('click', function() {
        console.log("Pengunjung membuka halaman About Me");
    });
});

// Efek navbar ketika halaman di-scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('shadow');
    } else {
        navbar.classList.remove('shadow');
    }
});

// Pesan ketika email diklik
const emailButton = document.querySelector('.contact-card .btn');

emailButton.addEventListener('click', function() {
    console.log("Pengunjung ingin menghubungi Febrianti");
});