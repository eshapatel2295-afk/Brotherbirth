/* ===================================
   BIRTHDAY WEBSITE - JAVASCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const welcomeScreen = document.getElementById("welcomeScreen");
    const openSurprise = document.getElementById("openSurprise");
    const birthdayMusic = document.getElementById("birthdayMusic");
    const musicToggle = document.getElementById("musicToggle");
    const musicIcon = document.getElementById("musicIcon");
    const musicLabel = document.getElementById("musicLabel");

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    const candlesContainer = document.getElementById("candles");
    const blowCandles = document.getElementById("blowCandles");
    const relightCandles = document.getElementById("relightCandles");
    const cakeMessage = document.getElementById("cakeMessage");

    const openLetter = document.getElementById("openLetter");
    const letterContent = document.getElementById("letterContent");

    const confettiContainer = document.getElementById("confettiContainer");

    // CREATE BACKGROUND STARS
    const starsContainer = document.getElementById("stars");

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.fontSize = `${Math.random() * 12 + 5}px`;
        star.style.setProperty("--duration", `${Math.random() * 4 + 2}s`);
        star.style.animationDelay = `${Math.random() * 5}s`;

        starsContainer.appendChild(star);
    }

    // WELCOME SCREEN
    openSurprise.addEventListener("click", () => {
        welcomeScreen.classList.add("hide");
        createConfetti(90);

        // Start music only after visitor interaction.
        birthdayMusic.play()
            .then(() => updateMusicButton(true))
            .catch(() => updateMusicButton(false));
    });

    // MUSIC CONTROL
    function updateMusicButton(isPlaying) {
        musicIcon.textContent = isPlaying ? "♫" : "♪";
        musicLabel.textContent = isPlaying ? "Music On" : "Music Off";
        musicToggle.classList.toggle("playing", isPlaying);
    }

    musicToggle.addEventListener("click", async () => {
        if (birthdayMusic.paused) {
            try {
                await birthdayMusic.play();
                updateMusicButton(true);
            } catch (error) {
                updateMusicButton(false);
                musicLabel.textContent = "Add music file";
            }
        } else {
            birthdayMusic.pause();
            updateMusicButton(false);
        }
    });

    birthdayMusic.addEventListener("pause", () => updateMusicButton(false));
    birthdayMusic.addEventListener("play", () => updateMusicButton(true));

    // MOBILE NAVIGATION
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("show");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("show");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // COUNTDOWN TO DECEMBER 5, 2026
    const birthdayDate = new Date(2026, 11, 5, 0, 0, 0);

    function updateCountdown() {
        const now = new Date();
        const nextBirthday = new Date(birthdayDate);

        if (now >= nextBirthday) {
            nextBirthday.setFullYear(now.getFullYear() + 1);
        }

        const difference = nextBirthday.getTime() - now.getTime();

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

        const heading = document.getElementById("countdownHeading");
        const message = document.getElementById("countdownMessage");

        if (now.toDateString() === birthdayDate.toDateString()) {
            heading.textContent = "IT'S YOUR BIRTHDAY!";
            message.textContent = "Happy 21st Birthday! Today is all yours! 🎉";
        } else {
            heading.textContent = "COUNTING DOWN TO YOUR DAY";
            message.textContent = "Your next birthday is getting closer!";
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // CREATE 21 CANDLES
    for (let i = 0; i < 21; i++) {
        const candle = document.createElement("div");
        candle.className = "candle";

        const flame = document.createElement("span");
        flame.className = "flame";

        candle.appendChild(flame);
        candlesContainer.appendChild(candle);
    }

    // BLOW OUT CANDLES
    blowCandles.addEventListener("click", () => {
        document.querySelectorAll(".flame").forEach(flame => {
            flame.classList.add("off");
        });

        cakeMessage.textContent = "Your wish is on its way! Make it a wonderful year! ♡";
        createConfetti(70);
    });

    // RELIGHT CANDLES
    relightCandles.addEventListener("click", () => {
        document.querySelectorAll(".flame").forEach(flame => {
            flame.classList.remove("off");
        });

        cakeMessage.textContent = "The candles are glowing again. Make another wish! ✨";
    });

    // BIRTHDAY QUIZ
    const questions = [
        {
            question: "What special birthday is being celebrated?",
            options: ["18th Birthday", "20th Birthday", "21st Birthday", "25th Birthday"],
            answer: 2
        },
        {
            question: "Who made this birthday website?",
            options: ["Your sister", "Your teacher", "Your neighbour", "Your friend"],
            answer: 0
        },
        {
            question: "What date is your birthday?",
            options: ["1 December", "5 December", "10 December", "25 December"],
            answer: 1
        },
        {
            question: "What should you do on your birthday?",
            options: ["Stay sad", "Forget the cake", "Make a wish and enjoy", "Do nothing"],
            answer: 2
        },
        {
            question: "What is the most important thing?",
            options: ["Money only", "Happiness and good memories", "Expensive gifts", "More homework"],
            answer: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionText = document.getElementById("questionText");
    const quizOptions = document.getElementById("quizOptions");
    const quizFeedback = document.getElementById("quizFeedback");
    const questionCount = document.getElementById("questionCount");
    const progressBar = document.getElementById("progressBar");
    const nextQuestion = document.getElementById("nextQuestion");
    const quizResult = document.getElementById("quizResult");
    const resultText = document.getElementById("resultText");
    const restartQuiz = document.getElementById("restartQuiz");

    function loadQuestion() {
        answered = false;

        const question = questions[currentQuestion];

        questionText.textContent = question.question;
        questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
        progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

        quizOptions.innerHTML = "";
        quizFeedback.textContent = "";
        nextQuestion.disabled = true;
        nextQuestion.textContent =
            currentQuestion === questions.length - 1 ? "See My Result →" : "Next Question →";

        question.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.className = "quiz-option";
            button.type = "button";
            button.textContent = option;

            button.addEventListener("click", () => selectAnswer(index, button));
            quizOptions.appendChild(button);
        });
    }

    function selectAnswer(selectedIndex, selectedButton) {
        if (answered) return;

        answered = true;

        const correctIndex = questions[currentQuestion].answer;
        const allOptions = quizOptions.querySelectorAll(".quiz-option");

        allOptions.forEach((button, index) => {
            button.disabled = true;

            if (index === correctIndex) {
                button.classList.add("correct");
            }
        });

        if (selectedIndex === correctIndex) {
            score++;
            quizFeedback.textContent = "Correct! You're doing great! ✨";
        } else {
            selectedButton.classList.add("wrong");
            quizFeedback.textContent = "Not quite! The correct answer is highlighted.";
        }

        nextQuestion.disabled = false;
    }

    nextQuestion.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        quizOptions.innerHTML = "";
        questionText.textContent = "You completed the birthday challenge!";
        quizFeedback.textContent = "";

        // Hide See My Result button
        nextQuestion.style.display = "none";

        quizResult.hidden = false;

        resultText.textContent = `You scored ${score} out of ${questions.length}. ${
            score === questions.length
                ? "Perfect score! You're a birthday superstar! 🏆"
                : "Thanks for playing! Keep smiling, birthday boy! ♡"
        }`;

        quizResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});

restartQuiz.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    // Show the button again
    nextQuestion.style.display = "";

    quizResult.hidden = true;
    loadQuestion();
});

loadQuestion();

    // LETTER OPEN/CLOSE
    openLetter.addEventListener("click", () => {
        const isOpen = !letterContent.hidden;

        letterContent.hidden = isOpen;
        openLetter.classList.toggle("open", !isOpen);
        openLetter.setAttribute("aria-expanded", String(!isOpen));

        if (!isOpen) {
            letterContent.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });

    // CONFETTI EFFECT
    function createConfetti(amount = 80) {
        const colors = ["#f6d477", "#f49ac2", "#a78bfa", "#ffffff", "#9ee7d0"];

        for (let i = 0; i < amount; i++) {
            const piece = document.createElement("span");
            piece.className = "confetti-piece";

            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = colors[
                Math.floor(Math.random() * colors.length)
            ];
            piece.style.setProperty("--fall-time", `${Math.random() * 2 + 2}s`);
            piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
            piece.style.animationDelay = `${Math.random() * 0.8}s`;

            confettiContainer.appendChild(piece);

            piece.addEventListener("animationend", () => piece.remove());
        }
    }

    // CELEBRATE BUTTON
    document.getElementById("celebrateButton").addEventListener("click", () => {
        createConfetti(160);
    });

    // REPLAY WEBSITE
    document.getElementById("replayButton").addEventListener("click", () => {
        welcomeScreen.classList.remove("hide");
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});