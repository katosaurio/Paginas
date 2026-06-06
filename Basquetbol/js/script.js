/* ==========================================
   EL MUNDO DEL BALONCESTO
   script.js
========================================== */

/* ==========================================
   MENÚ RESPONSIVE
========================================== */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* Cerrar menú al seleccionar enlace */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

/* ==========================================
   BOTÓN VOLVER ARRIBA
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ==========================================
   ANIMACIONES AL HACER SCROLL
========================================== */

const reveals = document.querySelectorAll(".reveal");

function revealElements() {

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealElements);
revealElements();

/* ==========================================
   CONTADORES ANIMADOS
========================================== */

const counters = document.querySelectorAll(".counter");

let statsStarted = false;

function startCounters() {

    const statsSection = document.getElementById("estadisticas");

    if (!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight && !statsStarted) {

        statsStarted = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;
            let current = 0;

            const increment = target / 100;

            const updateCounter = () => {

                if (current < target) {

                    current += increment;

                    counter.innerText = Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener("scroll", startCounters);
startCounters();

/* ==========================================
   GALERÍA MODAL
========================================== */

const galleryImages = document.querySelectorAll(".gallery-img");
const modal = document.querySelector(".modal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.querySelector(".close");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        modal.style.display = "flex";
        modalImg.src = img.src;

    });

});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", e => {

    if (e.target === modal) {
        modal.style.display = "none";
    }

});

/* ==========================================
   QUIZ NBA
========================================== */

const quizData = [

    {
        question: "¿Quién creó el baloncesto?",
        options: [
            "Michael Jordan",
            "James Naismith",
            "Larry Bird",
            "Magic Johnson"
        ],
        answer: "James Naismith"
    },

    {
        question: "¿Cuántos jugadores tiene un equipo en cancha?",
        options: [
            "4",
            "5",
            "6",
            "7"
        ],
        answer: "5"
    },

    {
        question: "¿Cuántos puntos vale un triple?",
        options: [
            "1",
            "2",
            "3",
            "4"
        ],
        answer: "3"
    },

    {
        question: "¿Quién es conocido como Black Mamba?",
        options: [
            "LeBron James",
            "Stephen Curry",
            "Kobe Bryant",
            "Shaquille O'Neal"
        ],
        answer: "Kobe Bryant"
    },

    {
        question: "¿Cuál es la liga más importante del mundo?",
        options: [
            "FIBA",
            "EuroLeague",
            "NCAA",
            "NBA"
        ],
        answer: "NBA"
    }

];

const quizContainer = document.getElementById("quiz-container");
const submitQuiz = document.getElementById("submitQuiz");
const quizResult = document.getElementById("quizResult");

/* Generar preguntas */

function loadQuiz() {

    quizData.forEach((item, index) => {

        const questionDiv = document.createElement("div");
        questionDiv.classList.add("question");

        questionDiv.innerHTML = `
            <h3>${index + 1}. ${item.question}</h3>

            ${item.options.map(option => `
                <label>
                    <input
                        type="radio"
                        name="question${index}"
                        value="${option}">
                    ${option}
                </label>
            `).join("")}
        `;

        quizContainer.appendChild(questionDiv);

    });

}

loadQuiz();

/* Resultado */

submitQuiz.addEventListener("click", () => {

    let score = 0;

    quizData.forEach((item, index) => {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected && selected.value === item.answer) {
            score++;
        }

    });

    let rank = "";

    if (score <= 2) {
        rank = "🏀 Rookie";
    }
    else if (score <= 4) {
        rank = "⭐ All-Star";
    }
    else {
        rank = "🏆 MVP";
    }

    quizResult.innerHTML = `
        Puntuación: ${score}/5 <br>
        Clasificación: ${rank}
    `;

});

/* ==========================================
   FORMULARIO DE CONTACTO
========================================== */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {

        formMessage.innerHTML =
            "⚠️ Completa todos los campos.";

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(correo)) {

        formMessage.innerHTML =
            "⚠️ Ingresa un correo válido.";

        return;
    }

    formMessage.innerHTML =
        "✅ Mensaje enviado correctamente.";

    contactForm.reset();

});

/* ==========================================
   MODO OSCURO / CLARO
========================================== */

const themeToggle =
    document.getElementById("themeToggle");

const body =
    document.body;

/* Cargar tema guardado */

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark-mode");

    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    const isDark =
        body.classList.contains("dark-mode");

    if (isDark) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';

    }

});

/* ==========================================
   FOOTER - AÑO AUTOMÁTICO
========================================== */

document.getElementById("year").innerHTML =
    `© ${new Date().getFullYear()} - El Mundo del Baloncesto`;

/* ==========================================
   EFECTO SUAVE HERO
========================================== */

window.addEventListener("scroll", () => {

    const hero =
        document.querySelector(".hero");

    const scrollPosition =
        window.pageYOffset;

    hero.style.backgroundPositionY =
        scrollPosition * 0.5 + "px";

});

/* ==========================================
   FIN DEL SCRIPT
========================================== */