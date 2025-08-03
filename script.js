window.onload = function() {
  const fortunes = [
    "tomorrow, success knocks. today, a quiet admirer sends luck :)",
    "you're more prepared than you know. trust yourself — someone else does :)",
    "Najah casts: +10 confidence, +20 clarity, +∞ support."
  ];

  const startBtn = document.querySelector('.start-btn');
  const introScreen = document.querySelector('.intro-screen');
  const mainContent = document.querySelector('.main-content');
  const bgMusic = document.getElementById('bgMusic');
  const cookie = document.getElementById('cookie');
  const loader = document.getElementById('loader');
  const messageEl = document.getElementById('message');

  startBtn.addEventListener('click', function() {
    introScreen.style.display = 'none';
    mainContent.style.display = 'block';
    bgMusic.play();
  });

  cookie.addEventListener('click', function(e) {
    loader.textContent = 'Opening the cosmic cookie... ✨';

    const message = fortunes[Math.floor(Math.random() * fortunes.length)];
    messageEl.textContent = message;
    messageEl.style.display = 'inline-block';

    // Animate fortune
    messageEl.classList.remove('reveal');
    void messageEl.offsetWidth;
    messageEl.classList.add('reveal');

    loader.style.display = 'none';

    // Sound
    const sparkleSound = new Audio("https://freesound.org/data/previews/272/272108_5121236-lq.mp3");
    sparkleSound.play();

    // Sparkle particles
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.left = (e.clientX + Math.random() * 100 - 50) + "px";
      sparkle.style.top = (e.clientY + Math.random() * 100 - 50) + "px";
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1000);
    }
  });
};