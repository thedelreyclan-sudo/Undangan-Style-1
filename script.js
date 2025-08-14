document.addEventListener("DOMContentLoaded", function() {

    const body = document.body;
    const mainContent = document.querySelector('.main-content');
    const openButton = document.getElementById('open-invitation');
    const cover = document.querySelector('.opening-cover');

    // 1. Logic for the Opening Cover
    body.classList.add('no-scroll'); // Prevent scrolling initially
    openButton.addEventListener('click', function() {
        cover.classList.add('opened');
        body.classList.remove('no-scroll');
        mainContent.style.display = 'block'; // Show the main content

        // Optional: Play audio after user interaction
        // const audio = new Audio('path/to/your/song.mp3');
        // audio.play();

        // Trigger reveal animations for elements already in view
        revealElements();
    });

    // 2. Countdown Timer Logic
    const countdownDate = new Date("Feb 14, 2026 09:00:00").getTime();

    const countdownFunction = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.getElementById("countdown").innerHTML = "The event has started!";
        }
    }, 1000);

    // 3. Scroll Reveal Animation Logic
    function revealElements() {
        const reveals = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;

        for (let i = 0; i < reveals.length; i++) {
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150; // Distance from bottom of viewport to trigger animation

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('visible');
            }
        }
    }

    window.addEventListener('scroll', revealElements);
});


// 4. Clipboard Copy Function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(function() {
        alert('Berhasil disalin: ' + text);
    }, function(err) {
        alert('Gagal menyalin. Coba lagi.');
    });
}