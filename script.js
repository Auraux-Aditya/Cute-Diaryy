// ======================
// PASSWORD CHECK
// ======================
function checkPassword() {

    const pass = document.getElementById("password").value;

    if (pass === "1234") {

        document.body.innerHTML = `
        <div class="home">

            <h1 class="title">Radhika Diary</h1>

            <p class="subtitle">Welcome Back ❤️</p>

            <button class="diary-btn" onclick="openDiary()">
                📖 Open Diary
            </button>

            <button class="gallery-btn" onclick="openGallery()">
                🖼️ Photo Gallery
            </button>

            <button class="music-btn" onclick="toggleMusic()">
                🎵 Music
            </button>

            <audio id="bgmusic" loop>
                <source src="Khat Navjot Ahuja 320 Kbps.mp3" type="audio/mpeg">
            </audio>

        </div>
        `;

        createHearts();

    } else {

        document.getElementById("error").innerHTML = "❌ Wrong Password";

    }

}

// ======================
// MUSIC
// ======================
function toggleMusic() {

    const music = document.getElementById("bgmusic");

    if (!music) {
        alert("Music file not found!");
        return;
    }

    if (music.paused) {

        music.play();

    } else {

        music.pause();

    }

}

// ======================
// HEARTS
// ======================
function createHearts() {

    setInterval(function () {

        const heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.position = "fixed";
        heart.style.bottom = "-30px";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 5000);

    }, 400);

}

// ======================
// DIARY
// ======================
function openDiary() {

    document.body.innerHTML = `
    <div class="book">

        <button class="back-btn" onclick="goHome()">
            🏠 Home
        </button>

        <div class="page">
            <h2>🌸 Dear Diary 🌸</h2>

            <p>
                Today was amazing ❤️<br><br>

                😊 smiled.<br>
                💖  stayed positive.<br>
                🌸 learned something new.<br>
                ✨ Never Give Up.<br>
                🎀 Keep Smiling.
            </p>
        </div>

        <div class="page">
            <h2>✨ Beautiful Memories</h2>

            <p>
                🌷 Dream Big.<br>
                🦋 Believe Yourself.<br>
                💕 Stay Happy.<br>
                🌸 Enjoy Every Moment.
            </p>
        </div>

    </div>
    `;

}

// ======================
// GALLERY
// ======================
function openGallery() {

    document.body.innerHTML = `
    <div class="gallery">

        <h1>📸 Your Memories ❤️</h1>

        <div class="photos">

            <img src="images/photo1.jpg">
            <img src="images/photo2.jpg">
            <img src="images/photo3.jpg">
            <img src="images/photo4.jpg">

        </div>

        <button onclick="goHome()">
            🏠 Home
        </button>

    </div>
    `;

}

// ======================
// HOME
// ======================
function goHome() {
    location.reload();
}
function goHome() {

document.body.innerHTML = `

<div class="home">

<h1 class="title">Radhika Diary</h1>

            <p class="subtitle">Welcome Back ❤️</p>

            <button class="diary-btn" onclick="openDiary()">
                📖 Open Diary
            </button>

            <button class="gallery-btn" onclick="openGallery()">
                🖼️ Photo Gallery
            </button>

            <button class="music-btn" onclick="toggleMusic()">
                🎵 Music
            </button>

            <audio id="bgmusic" loop>
                <source src="Khat Navjot Ahuja 320 Kbps.mp3" type="audio/mpeg">
            </audio>


</div>

`;

createHearts();

}