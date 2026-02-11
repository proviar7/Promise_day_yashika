const music = document.getElementById('bgMusic');

function startJourney() {
    // Music play with Fade-in
    music.volume = 0;
    music.play();
    let vol = 0;
    const interval = setInterval(() => {
        if (vol < 0.7) {
            vol += 0.05;
            music.volume = vol;
        } else {
            clearInterval(interval);
        }
    }, 200);

    // Transition to first section
    document.getElementById('start').style.display = 'none';
    document.getElementById('sec1').style.display = 'flex';
}

function scrollToNext(nextId) {
    const currentSection = event.target.parentElement;
    document.getElementById(nextId).style.display = 'flex';
    document.getElementById(nextId).scrollIntoView({ behavior: 'smooth' });
}

// Background star effect
function createStars() {
    const star = document.createElement('div');
    star.innerHTML = '✨';
    star.style.position = 'fixed';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.fontSize = '10px';
    star.style.opacity = Math.random();
    document.body.appendChild(star);
    
    setTimeout(() => star.remove(), 3000);
}
setInterval(createStars, 200);
