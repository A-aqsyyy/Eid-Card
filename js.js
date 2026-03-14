
    // Generate floating stars
    const container = document.getElementById('starsContainer');
    const starChars = ['★', '✦', '✶', '✸', '⭐', '🌟', '✨'];
    
    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      star.textContent = starChars[Math.floor(Math.random() * starChars.length)];
      
      const startFromTop = Math.random() > 0.5;
      if (startFromTop) {
        star.style.top = '-10vh';
        star.style.bottom = 'auto';
        star.style.animationName = 'floatStarDown';
      } else {
        star.style.bottom = '-10vh';
        star.style.top = 'auto';
      }
      
      star.style.left = Math.random() * 100 + 'vw';
      star.style.fontSize = (14 + Math.random() * 22) + 'px';
      star.style.animationDuration = (6 + Math.random() * 12) + 's';
      star.style.animationDelay = (Math.random() * 10) + 's';
      star.style.opacity = (0.4 + Math.random() * 0.6).toString();
      
      container.appendChild(star);
    }

    // Envelope click logic
    const envelopeContainer = document.getElementById('container');
    const envelope = document.getElementById('envelope');
    let isOpened = false;
    let autoCloseTimer;

    envelope.addEventListener('click', () => {
      if (!isOpened) {
        isOpened = true;
        envelopeContainer.classList.add('opened');
        
        // Auto close after 5 seconds
        autoCloseTimer = setTimeout(() => {
          closeEnvelope();
        }, 5000);
      }
    });

    function closeEnvelope() {
      isOpened = false;
      envelopeContainer.classList.remove('opened');
      clearTimeout(autoCloseTimer);
    }
  