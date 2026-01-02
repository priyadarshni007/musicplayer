/* AUTH */
function signup() {
    let u = document.getElementById("signupUser").value;
    let p = document.getElementById("signupPass").value;

    if (u && p) {
        localStorage.setItem("user", u);
        localStorage.setItem("pass", p);
        alert("Account created!");
        window.location.href = "index.html";
    } else {
        alert("Fill all fields");
    }
}

function login() {
    let u = document.getElementById("loginUser").value;
    let p = document.getElementById("loginPass").value;

    if (u === localStorage.getItem("user") &&
        p === localStorage.getItem("pass")) {
        window.location.href = "home.html";
    } else {
        alert("Invalid credentials");
    }
}

/* MUSIC PLAYER */
const songs = [
    { name: "amor-napraia", file: "songs/amor-napraia.mp3" },
    { name: "lost-sky-fearless", file: "songs/lost-sky-fearless.mp3" },
    { name: "neffex-grateful", file: "songs/neffex-grateful.mp3" },
    { name: "warriyo-mortals", file: "songs/warriyo-mortals.mp3" }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("songTitle");
const progress = document.getElementById("progress");

function loadSong() {
    audio.src = songs[index].file;
    title.innerText = songs[index].name;
}

function playPause() {
    if (audio.paused) {
        audio.play()
            .then(() => console.log("Playing"))
            .catch(err => alert("Audio blocked. Use Live Server."));
    } else {
        audio.pause();
    }
}

function nextSong() {
    index = (index + 1) % songs.length;
    loadSong();
    audio.play();
}

function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong();
    audio.play();
}

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

window.onload = loadSong;
