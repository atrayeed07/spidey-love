document.addEventListener('DOMContentLoaded', () => {
    
    // VARIABLES
    const scene1 = document.getElementById('scene-1');
    const scene2 = document.getElementById('scene-2');
    const scene3 = document.getElementById('scene-3');
    
    const btnIntro = document.getElementById('btn-intro');
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    
    const textElement = document.getElementById('typewriter-text');
    const audio = document.getElementById('bg-music');

    // Variable to track growth scale
    let yesScale = 1;

    // HELPER: Play Music
    function playMusic() {
        if (audio) {
            audio.volume = 0.5;
            audio.play().catch(err => console.log("Audio blocked"));
        }
    }

    // HELPER: Switch Scene
    function switchScene(from, to) {
        from.classList.remove('active-scene');
        from.classList.add('hidden-scene');
        setTimeout(() => {
            to.classList.remove('hidden-scene');
            to.classList.add('active-scene');
        }, 100);
    }

    // SCENE 1 -> 2
    btnIntro.addEventListener('click', () => {
        playMusic();
        switchScene(scene1, scene2);
        setTimeout(() => {
            const text = "Will you be my Valentine? 💖";
            let i = 0;
            textElement.innerHTML = "";
            function type() {
                if (i < text.length) {
                    textElement.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, 50);
                }
            }
            type();
        }, 800);
    });

    // --- RUNAWAY NO BUTTON & GROWING YES BUTTON ---
    const moveNoButton = (e) => {
        e.preventDefault();
        
        // 1. Make Yes Button Bigger (using Scale so text fits)
        yesScale += 0.2; // Increase scale by 20%
        btnYes.style.transform = `scale(${yesScale})`;

        // 2. Move No Button
        // Get Boundaries
        const maxWidth = window.innerWidth - btnNo.offsetWidth - 20;
        const maxHeight = window.innerHeight - btnNo.offsetHeight - 20;

        // Random Position
        const newX = Math.random() * maxWidth;
        const newY = Math.random() * maxHeight;

        // Apply Fixed Position (to let it fly freely)
        btnNo.style.position = 'fixed';
        btnNo.style.left = newX + 'px';
        btnNo.style.top = newY + 'px';
    };

    btnNo.addEventListener('mouseover', moveNoButton);
    btnNo.addEventListener('touchstart', moveNoButton);
    btnNo.addEventListener('click', moveNoButton);

    // SCENE 2 -> 3
    btnYes.addEventListener('click', () => {
        switchScene(scene2, scene3);
        startConfetti();
    });

    function startConfetti() {
        setInterval(() => {
            const el = document.createElement('div');
            el.classList.add('floating-heart');
            el.innerHTML = Math.random() > 0.5 ? '❤️' : '🕸️';
            el.style.left = Math.random() * 100 + 'vw';
            el.style.top = '-10px';
            el.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 5000);
        }, 200);
    }
});