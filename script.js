document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    const photos = [
        {
            type: 'video',
            src: 'media1.mp4',
            title: '...'
        },
        {
            type: 'image',
            src: 'media5.jpeg',
            title: '...'
        },
        {
            type: 'image',
            src: 'media3.jpeg',
            title: '...'
        },
        {
            type: 'image',
            src: 'media6.jpeg',
            title: '...'
        },
        {
            type: 'video',
            src: 'media4.mp4',
            title: '...'
        }
    ];

    let currentPhotoIndex = 0;

    // --- DOM Elements ---
    const welcomeCard = document.getElementById('welcomeCard');
    const photoCard = document.getElementById('photoCard');
    const proposalCard = document.getElementById('proposalCard');
    const currentPhotoImg = document.getElementById('currentPhoto');
    const photoTitle = document.getElementById('photoTitle');
    const nextBtn = document.getElementById('nextBtn');
    const startBtn = document.getElementById('startBtn');
    const yesBtn = document.getElementById('yesBtn'); // Add specific ID ref if needed or rely on existing layout
    const noBtn = document.getElementById('noBtn');
    const noImage = document.getElementById('noImage');
    const noReactionContainer = document.getElementById('noReactionContainer');
    const backgroundEffects = document.querySelector('.background-effects');

    let noClickCount = 0;
    const noMessages = [
        "Are you sure? 😎",
        "Look at the other button... 👈",
        "Think again 😔.",
        "" // Empty string trigger for image
    ];

    // --- Initialization ---
    // Preload images for smoother transition
    // Preload images for smoother transition
    photos.forEach(photo => {
        if (photo.type === 'image') {
            const img = new Image();
            img.src = photo.src;
        }
    });

    updatePhotoDisplay();
    startBackgroundHearts();

    // --- Event Listeners ---
    startBtn.addEventListener('click', handleStartClick);
    nextBtn.addEventListener('click', handleNextClick);

    // Add Yes Button Logic (Simple celebration)
    yesBtn.addEventListener('click', () => {
        proposalCard.innerHTML = `
            <div class="card-content">
                <div class="heart-container"><div class="heart-beat">💖</div></div>
                <h1 class="title">Yay! I knew it!</h1>
                <p class="subtitle">Best Valentine Ever!</p>
                <img src="https://media1.tenor.com/m/Ck9um1QbyioAAAAC/jhb.gif" alt="Celebration" style="max-width: 100%; border-radius: 10px; margin-top: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
            </div>
        `;
        createConfetti(200);

        // WhatsApp Redirect after 3 seconds
        setTimeout(() => {
            window.location.href = "https://wa.me/254740548404?text=Yes!%20I'd%20Love%20To%20<3";
        }, 4000);
    });

    // Add No Button Logic
    noBtn.addEventListener('click', handleNoClick);

    // --- Functions ---
    function handleNoClick() {
        noReactionContainer.classList.remove('hidden');

        if (noClickCount < noMessages.length) {
            const msg = noMessages[noClickCount];
            noBtn.textContent = msg;

            noClickCount++;

            // If we've run out of text messages, hide button and show image
            if (noClickCount === noMessages.length) {
                noBtn.style.display = 'none';
                noImage.src = "https://media1.tenor.com/m/mWJO75KsSMAAAAAC/pawpaw.gif"; // Pawpaw GIF
                noImage.classList.remove('hidden');
                noImage.classList.add('show');
            }
        }
    }

    function handleStartClick() {
        // Hide welcome card with fade
        welcomeCard.classList.add('hidden');

        setTimeout(() => {
            welcomeCard.style.display = 'none';
            photoCard.classList.remove('hidden');
            createConfetti(50);
        }, 500);
    }

    function handleNextClick() {
        currentPhotoIndex++;

        if (currentPhotoIndex < photos.length) {
            // Show next photo with a small transition
            animatePhotoChange(() => {
                updatePhotoDisplay();
            });
        } else {
            // Reached the end -> Show Proposal
            transitionToProposal();
        }
    }

    function updatePhotoDisplay() {
        if (currentPhotoIndex < photos.length) {
            const photoData = photos[currentPhotoIndex];
            photoTitle.textContent = photoData.title;

            const currentVideo = document.getElementById('currentVideo');

            // Handle Media Type
            if (photoData.type === 'video') {
                currentPhotoImg.classList.add('hidden'); // Ensure you have a .hidden class or set display:none
                currentPhotoImg.style.display = 'none';

                currentVideo.src = photoData.src;
                currentVideo.classList.remove('hidden');
                currentVideo.style.display = 'block';
                // Add muted to allow autoplay in most browsers
                currentVideo.muted = true;
                currentVideo.play().catch(e => console.log('Autoplay prevented:', e));
            } else {
                currentVideo.pause();
                currentVideo.classList.add('hidden');
                currentVideo.style.display = 'none';

                currentPhotoImg.src = photoData.src;
                currentPhotoImg.classList.remove('hidden');
                currentPhotoImg.style.display = 'block';
            }

            // Change button text on last slide
            if (currentPhotoIndex === photos.length - 1) {
                nextBtn.innerHTML = 'One more thing... <span class="btn-icon">❤️</span>';
            }
        }
    }

    function animatePhotoChange(callback) {
        const photoFrame = document.querySelector('.photo-frame');
        // Simple fade out/in effect
        photoFrame.style.opacity = '0';
        photoFrame.style.transform = 'scale(0.9) rotate(0deg)';

        setTimeout(() => {
            callback();
            photoFrame.style.opacity = '1';
            photoFrame.style.transform = 'rotate(-2deg)';
        }, 300);
    }

    function transitionToProposal() {
        // Hide photo card
        photoCard.classList.add('hidden');

        setTimeout(() => {
            // Show proposal card
            photoCard.style.display = 'none'; // Fully remove from flow
            proposalCard.classList.remove('hidden');

            // Trigger celebration!
            createConfetti(100);

            // Re-trigger confetti periodically
            setInterval(() => createConfetti(20), 4000);

        }, 500);
    }

    function startBackgroundHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 5 + 10 + 's';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            backgroundEffects.appendChild(heart);
            setTimeout(() => heart.remove(), 15000);
        }, 800);
    }

    function createConfetti(amount = 50) {
        const colors = ['#800000', '#D00000', '#D4AF37', '#FFFFFF'];

        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.animationDuration = Math.random() * 2 + 1 + 's';

            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }
});
