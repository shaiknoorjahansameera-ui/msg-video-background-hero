
const video = document.getElementById("video");
const playBtn = document.getElementById("playBtn");
const muteBtn = document.getElementById("muteBtn");
const hero = document.getElementById("hero");

const connection = navigator.connection;
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

const saveData = connection && connection.saveData;
const noVideo = saveData || motion.matches;

let wasPlaying = false;

// Update play button
function updatePlayButton() {
    if (video.paused) {
        playBtn.innerHTML = '<i class="ri-play-fill"></i>';
        playBtn.setAttribute("aria-label", "Play video");
    } else {
        playBtn.innerHTML = '<i class="ri-pause-fill"></i>';
        playBtn.setAttribute("aria-label", "Pause video");
    }
}

// Data saver and reduced motion
if (noVideo) {
    video.pause();
    video.removeAttribute("src");
    video.querySelector("source").removeAttribute("src");
    video.load();
    playBtn.disabled = true;
    playBtn.setAttribute("aria-label", "Video unavailable");
    playBtn.innerHTML = '<i class="ri-play-fill"></i>';
} else {
    video.addEventListener("play", updatePlayButton);
    video.addEventListener("pause", updatePlayButton);
}

// Play and pause
playBtn.addEventListener("click", function() {
    if (noVideo) return;

    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

// Mute and unmute
muteBtn.addEventListener("click", function() {
    video.muted = !video.muted;

    if (video.muted) {
        muteBtn.innerHTML = '<i class="ri-volume-mute-fill"></i>';
        muteBtn.setAttribute("aria-label", "Unmute video");
    } else {
        muteBtn.innerHTML = '<i class="ri-volume-up-fill"></i>';
        muteBtn.setAttribute("aria-label", "Mute video");
    }
});

// Pause video outside the screen
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (noVideo) return;

        if (!entry.isIntersecting) {
            wasPlaying = !video.paused;
            video.pause();
        } else if (wasPlaying) {
            video.play();
            wasPlaying = false;
        }
    });
});

observer.observe(hero);
