
// ============================================
// 37 FAMILY PHOTOGRAPHS
// ============================================

const memories = [
    { image: "pic 1.jpeg", caption: "A little moment worth keeping ❤️" },
    { image: "pic 2.jpeg", caption: "Woh bhi kya din the!" },
    { image: "pic 3.jpeg", caption: "Our favourite kind of chaos." },
    { image: "pic 4.jpeg", caption: "Apne log, apni duniya." },
    { image: "pic 5.jpeg", caption: "Time flies, memories stay. " },
    { image: "pic 6.jpeg", caption: "Our Forever HERO." },
    { image: "pic 7.jpeg", caption: "Thodi masti, dher saara pyaar." },
    { image: "pic 8.jpeg", caption: "Golden Memories !" },

    { image: "pic 9.jpeg", caption: "Some moments just stay forever." },
    { image: "pic 10.jpeg", caption: "Har tasveer ki ek kahaani hai...." },
    { image: "pic 11.jpeg", caption: "Together is our favourite place." },
    { image: "pic 12.jpeg", caption: "Our very own superstar!" },
    { image: "pic 13.jpeg", caption: "Kuch yaadein kabhi purani nahi hoti." },
    { image: "pic 14.jpeg", caption: "To the man who makes it all special." },
    { image: "pic 15.jpeg", caption: "More memories, more madness!" },
    { image: "pic 16.jpeg", caption: "Home is wherever we are." },

    { image: "pic 17.jpeg", caption: "The man, the charm, the legend. " },
    { image: "pic 18.jpeg", caption: "Laughter was always guaranteed." },
    { image: "pic 19.jpeg", caption: "Chhoti chhoti khushiyan..." },
    { image: "pic 20.jpeg", caption: "Love you POPSIE !" },
    { image: "pic 21.jpeg", caption: "Life is better together." },
    { image: "pic 22.jpeg", caption: "Too many memories, too little space!" },
    { image: "pic 23.jpeg", caption: "One more beautiful memory." },

    { image: "pic 24.jpeg", caption: "The stories behind these smiles!" },
    { image: "pic 25.jpeg", caption: "Looking this good should be illegal!" },
    { image: "pic 26.jpeg", caption: "Lots of Mastiii..." },
    { image: "pic 27.jpeg", caption: "To the man who makes it all special!" },
    { image: "pic 28.jpeg", caption: "The KING has arrived !" },
    { image: "pic 29.jpeg", caption: "Bas aise hi saath rehna." },
    { image: "pic 30.jpeg", caption: "Ageing like Fine Wine !!!" },

    { image: "pic 31.jpeg", caption: "The memories never really end." },
    { image: "pic 32.jpeg", caption: "Our kind of happiness." },
    { image: "pic 33.jpeg", caption: "Made of little moments." },
    { image: "pic 34.jpeg", caption: "Blessed to call you Papa ! hihihihi " },
    { image: "pic 35.jpeg", caption: "A lifetime of stories." },
    { image: "pic 36.jpeg", caption: "With love, always. ❤️" },
    { image: "pic 37.jpeg", caption: "To many more memories, Papa!" }
];


// ============================================
// PAGE ELEMENTS
// ============================================

const memoryArea = document.getElementById("memoryArea");
const photoOverlay = document.getElementById("photoOverlay");
const largePhoto = document.getElementById("largePhoto");
const photoCaption = document.getElementById("photoCaption");
const photoNumber = document.getElementById("photoNumber");
const nextButton = document.getElementById("nextButton");

const introScreen = document.getElementById("introScreen");
const filmScreen = document.getElementById("filmScreen");
const endingScreen = document.getElementById("endingScreen");
const birthdayPage = document.getElementById("birthdayPage");

const filmStage = document.getElementById("filmStage");
const filmCaption = document.getElementById("filmCaption");
const filmCounter = document.getElementById("filmCounter");
const filmProgressBar = document.getElementById("filmProgressBar");
const filmPauseButton = document.getElementById("filmPauseButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicVolume = document.getElementById("musicVolume");


// ============================================
// GALLERY SETTINGS
// ============================================

let currentGroup = 0;
const pageSizes = [7, 8, 7, 8, 7];

const layouts = [
    "wide note-below",
    "small note-right",
    "tall note-below",
    "medium note-left",
    "small note-below",
    "wide note-right",
    "medium note-below",
    "small note-left"
];

const paperColours = [
    "#F1E2C9",
    "#EAD5D0",
    "#D5E4DA",
    "#E6DCCB",
    "#E9D4C1",
    "#DCE4D3",
    "#E9D7D1"
];

const darkerPaperColours = [
    "#D6B66F",
    "#C18B72",
    "#174638",
    "#B99A75",
    "#A87862",
    "#8D9B78",
    "#A96E75"
];


// ============================================
// GALLERY
// ============================================

function showMemories() {
    memoryArea.innerHTML = "";

    const start = pageSizes
        .slice(0, currentGroup)
        .reduce((total, size) => total + size, 0);

    const end = Math.min(
        start + pageSizes[currentGroup],
        memories.length
    );

    const group = memories.slice(start, end);

    memoryArea.dataset.pageSize = group.length;
    memoryArea.dataset.page = currentGroup + 1;

    group.forEach((memory, index) => {
        const photoIndex = start + index;
        const colourIndex = photoIndex % paperColours.length;

        const card = document.createElement("div");
        card.className = "scrap-card " + layouts[photoIndex % layouts.length];

        const paper = document.createElement("div");
        paper.className = "scrap-paper";
        paper.style.setProperty("--paper-colour", paperColours[colourIndex]);

        const frame = document.createElement("div");
        frame.className = "scrap-photo";

        const photo = document.createElement("img");
        photo.src = "images/" + memory.image;
        photo.alt = memory.caption;
        photo.loading = "lazy";

        const note = document.createElement("p");
        note.className = "scrap-caption";
        note.textContent = memory.caption;

        frame.appendChild(photo);
        paper.appendChild(frame);
        paper.appendChild(note);
        card.appendChild(paper);

        card.addEventListener("click", () => openPhoto(photoIndex));

        memoryArea.appendChild(card);
    });

    nextButton.textContent =
        currentGroup === pageSizes.length - 1
            ? "Start Again ↻"
            : "Turn the Page →";
}


// ============================================
// ENLARGED PHOTO VIEWER
// ============================================

let currentPhotoIndex = 0;

function openPhoto(index) {
    currentPhotoIndex = index;
    updateLargePhoto();
    photoOverlay.classList.add("show");
}

function updateLargePhoto() {
    const memory = memories[currentPhotoIndex];

    largePhoto.src = "images/" + memory.image;
    largePhoto.alt = memory.caption;
    photoCaption.textContent = memory.caption;

    photoNumber.textContent =
        "MEMORY " + (currentPhotoIndex + 1) + " OF " + memories.length;

    const colourIndex = currentPhotoIndex % darkerPaperColours.length;

    photoOverlay.style.setProperty(
        "--popup-paper",
        darkerPaperColours[colourIndex]
    );
}

function changePhoto(direction) {
    currentPhotoIndex += direction;

    if (currentPhotoIndex < 0) {
        currentPhotoIndex = memories.length - 1;
    }

    if (currentPhotoIndex >= memories.length) {
        currentPhotoIndex = 0;
    }

    updateLargePhoto();
}

function closePhoto() {
    photoOverlay.classList.remove("show");
}


// ============================================
// GALLERY PAGE NAVIGATION
// ============================================

function nextMemories() {
    currentGroup++;

    if (currentGroup >= pageSizes.length) {
        currentGroup = 0;
    }

    showMemories();
}


// ============================================
// BIRTHDAY GIFT REVEAL
// ============================================

function startBirthdaySurprise() {
    const giftButton = document.getElementById("giftButton");
    const surpriseContent = document.getElementById("surpriseContent");
    const confettiContainer = document.getElementById("confettiContainer");

    giftButton.style.display = "none";
    document.getElementById("introGreeting").style.display = "none";
    surpriseContent.classList.add("show");

    const colours = [
        "#D6B66F",
        "#C18B72",
        "#174638",
        "#E9DCC4",
        "#542638"
    ];

    for (let i = 0; i < 90; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.backgroundColor =
            colours[Math.floor(Math.random() * colours.length)];
        piece.style.animationDelay = Math.random() * 1.5 + "s";

        confettiContainer.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);
    }
}


// ============================================
// MEMORY FILM SEQUENCE
// ============================================

let filmSequence = [];
let filmStep = 0;
let filmTimer = null;
let filmPaused = false;
let remainingTime = 0;
let stepStartTime = 0;
let currentStepDuration = 0;
let musicUnavailable = false;

function createFilmSequence() {
    filmSequence = [];

    let index = 0;

    while (index < memories.length) {
        filmSequence.push({
            type: "single",
            indices: [index],
            duration: 4200
        });

        index++;

        if (index < memories.length) {
            const group = [];

            for (let i = 0; i < 3 && index < memories.length; i++) {
                group.push(index);
                index++;
            }

            filmSequence.push({
                type: "scrapbook",
                indices: group,
                duration: 6200
            });
        }
    }
}


// ============================================
// START AND DISPLAY FILM
// ============================================

function startMemoryFilm() {
    stopFilmTimer();

    introScreen.style.display = "none";
    endingScreen.classList.remove("show");
    birthdayPage.classList.remove("show-gallery");
    filmScreen.classList.add("show");

    filmPaused = false;
    filmStep = 0;

    filmPauseButton.textContent = "Ⅱ Pause";
    filmStage.classList.remove("paused");

    createFilmSequence();
    showFilmStep();
}

function showFilmStep() {
    stopFilmTimer();

    if (filmStep >= filmSequence.length) {
        finishMemoryFilm();
        return;
    }

    if (filmStep < 0) {
        filmStep = 0;
    }

    const step = filmSequence[filmStep];

    filmStage.innerHTML = "";

    const firstNumber = step.indices[0] + 1;
    const lastNumber = step.indices[step.indices.length - 1] + 1;

    filmCounter.textContent =
        String(firstNumber).padStart(2, "0") +
        " – " +
        String(lastNumber).padStart(2, "0") +
        " / 37";

    if (step.type === "single") {
        showCinematicPhoto(step.indices[0]);
        filmCaption.textContent = "";
    } else {
        showScrapbookScene(step.indices);
        filmCaption.textContent = "Little moments, treasured forever...";
    }

    updateFilmProgress();

    currentStepDuration = step.duration;
    remainingTime = step.duration;

    if (!filmPaused) {
        startFilmTimer(remainingTime);
    }
}


// ============================================
// SINGLE CINEMATIC PHOTO
// ============================================

function showCinematicPhoto(index) {
    const memory = memories[index];

    const scene = document.createElement("div");
    scene.className = "film-single";

    const photo = document.createElement("img");
    photo.src = "images/" + memory.image;
    photo.alt = memory.caption;

    const caption = document.createElement("p");
    caption.className = "film-single-caption";
    caption.textContent = memory.caption;

    scene.appendChild(photo);
    scene.appendChild(caption);

    filmStage.appendChild(scene);
}


// ============================================
// THREE-PHOTO SCRAPBOOK SCENE
// ============================================

function showScrapbookScene(indices) {
    const scene = document.createElement("div");
    scene.className = "film-scrapbook";

    indices.forEach((index) => {
        const memory = memories[index];

        const card = document.createElement("div");
        card.className = "film-scrap-card";

        const photo = document.createElement("img");
        photo.src = "images/" + memory.image;
        photo.alt = memory.caption;

        const caption = document.createElement("p");
        caption.textContent = memory.caption;

        card.appendChild(photo);
        card.appendChild(caption);
        scene.appendChild(card);
    });

    filmStage.appendChild(scene);
}


// ============================================
// FILM TIMER
// ============================================

function startFilmTimer(duration) {
    stopFilmTimer();

    currentStepDuration = duration;
    remainingTime = duration;
    stepStartTime = Date.now();

    filmTimer = setTimeout(() => {
        filmTimer = null;

        if (!filmPaused) {
            filmStep++;
            showFilmStep();
        }
    }, duration);
}

function stopFilmTimer() {
    if (filmTimer !== null) {
        clearTimeout(filmTimer);
        filmTimer = null;
    }
}


// ============================================
// PAUSE AND RESUME
// ============================================

function toggleFilmPause() {
    if (!filmPaused) {
        filmPaused = true;

        const elapsed = Date.now() - stepStartTime;
        remainingTime = Math.max(0, currentStepDuration - elapsed);

        stopFilmTimer();
        filmStage.classList.add("paused");
        filmPauseButton.textContent = "▶ Resume";
    } else {
        filmPaused = false;

        filmStage.classList.remove("paused");
        filmPauseButton.textContent = "Ⅱ Pause";

        startFilmTimer(remainingTime);
    }
}


// ============================================
// MANUAL NEXT AND PREVIOUS SCENES
// ============================================

function nextFilmStep() {
    stopFilmTimer();

    filmStep++;

    if (filmStep >= filmSequence.length) {
        finishMemoryFilm();
        return;
    }

    showFilmStep();
}

function previousFilmStep() {
    stopFilmTimer();

    filmStep--;

    if (filmStep < 0) {
        filmStep = 0;
    }

    showFilmStep();
}


// ============================================
// FILM PROGRESS
// ============================================

function updateFilmProgress() {
    const totalSteps = filmSequence.length;
    const progress = ((filmStep + 1) / totalSteps) * 100;

    filmProgressBar.style.width = progress + "%";
}


// ============================================
// END AND REPLAY FILM
// ============================================

function finishMemoryFilm() {
    stopFilmTimer();

    filmPaused = false;
    filmStage.classList.remove("paused");

    backgroundMusic.pause();
    musicButton.textContent = "♫ Music: Off";

    filmScreen.classList.remove("show");
    endingScreen.classList.add("show");
}

function replayFilm() {
    stopFilmTimer();

    endingScreen.classList.remove("show");
    birthdayPage.classList.remove("show-gallery");
    filmScreen.classList.add("show");

    filmPaused = false;
    filmPauseButton.textContent = "Ⅱ Pause";
    filmStage.classList.remove("paused");

    filmStep = 0;
    filmProgressBar.style.width = "0%";

    showFilmStep();
}


// ============================================
// BACKGROUND MUSIC
// ============================================

async function toggleMusic() {
    if (!backgroundMusic.paused) {
        backgroundMusic.pause();
        musicButton.textContent = "♫ Music: Off";
        return;
    }

    if (musicUnavailable) {
        musicButton.textContent = "♫ Add music.mp3";
        return;
    }

    try {
        await backgroundMusic.play();
        musicButton.textContent = "♫ Music: On";
    } catch (error) {
        musicUnavailable = true;
        musicButton.textContent = "♫ Add music.mp3";
        console.error("Music could not be played:", error);
    }
}

function changeMusicVolume(value) {
    backgroundMusic.volume = Number(value);
}


// ============================================
// OPEN THE GALLERY
// ============================================

function enterGallery() {
    stopFilmTimer();

    filmPaused = false;
    filmStage.classList.remove("paused");

    backgroundMusic.pause();
    musicButton.textContent = "♫ Music: Off";

    endingScreen.classList.remove("show");
    filmScreen.classList.remove("show");
    birthdayPage.classList.add("show-gallery");

    currentGroup = 0;
    showMemories();

    window.scrollTo(0, 0);
}


// ============================================
// PHOTO VIEWER CONTROLS
// ============================================

photoOverlay.addEventListener("click", (event) => {
    if (event.target === photoOverlay) {
        closePhoto();
    }
});

document.addEventListener("keydown", (event) => {
    if (!photoOverlay.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        closePhoto();
    }

    if (event.key === "ArrowRight") {
        changePhoto(1);
    }

    if (event.key === "ArrowLeft") {
        changePhoto(-1);
    }
});


// ============================================
// INITIALISE
// ============================================

backgroundMusic.volume = 0.5;
musicVolume.value = "0.5";

showMemories();
