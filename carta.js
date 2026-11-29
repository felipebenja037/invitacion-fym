
/* =====================================================
   INVITACIÓN DE MATRIMONIO
   FELIPE & MARIANELA

   Archivo: carta.js

   Funciones:
   1. Apertura del sobre.
   2. Animación de la fotografía.
   3. Reproducción de música.
   4. Cuenta regresiva.
   5. Control de reproducción musical.
===================================================== */


/* =====================================================
   1. ELEMENTOS PRINCIPALES
===================================================== */

const envelopeScreen = document.getElementById("envelopeScreen");

const envelope = document.getElementById("envelope");

const openSeal = document.getElementById("openSeal");

const invitationContent = document.getElementById("invitationContent");

const weddingAudio = document.getElementById("weddingAudio");

const musicToggle = document.getElementById("musicToggle");

const musicIcon = document.getElementById("musicIcon");


/* =====================================================
   2. CONFIGURACIÓN DE LA BODA
===================================================== */

// Fecha de la ceremonia.
// Formato: Año, mes - 1, día, hora, minuto.

const weddingDate = new Date(
    2026,
    11,
    23,
    12,
    30,
    0
).getTime();


/* =====================================================
   3. SECUENCIA DE APERTURA DEL SOBRE
===================================================== */

let invitationOpened = false;

openSeal.addEventListener("click", function () {

    if (invitationOpened) return;
    invitationOpened = true;
    openSeal.disabled = true;

    // La música comienza directamente desde la interacción del usuario.
    weddingAudio.play()
        .then(updateMusicButton)
        .catch(function (error) {
            console.warn("No se pudo iniciar la música automáticamente:", error);
        });

    // 1. El sello gira y el sobre crece lentamente.
    envelope.classList.add("opening");

    // 2. Cuando el sobre ya tomó su tamaño, se abre la solapa.
    setTimeout(function () {
        envelope.classList.add("flap-open");
    }, 1750);

    // 3. La fotografía sale y recorre el arco hasta quedar centrada.
    setTimeout(function () {
        envelope.classList.add("photo-flight");
    }, 3050);

    // 4. Mantener la fotografía quieta durante cuatro segundos.
    // 5. Después, revelar el contenido de la invitación.
    setTimeout(function () {
        envelopeScreen.classList.add("hidden");
        invitationContent.classList.add("visible");
        document.body.classList.add("invitation-open");
    }, 3050 + 2250 + 4000);

});


/* =====================================================
   4. CUENTA REGRESIVA
===================================================== */

function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;


    // Elementos donde se mostrarán los valores.

    const daysElement = document.getElementById("days");

    const hoursElement = document.getElementById("hours");

    const minutesElement = document.getElementById("minutes");

    const secondsElement = document.getElementById("seconds");


    // Si la fecha ya pasó.

    if (difference <= 0) {

        daysElement.textContent = "00";

        hoursElement.textContent = "00";

        minutesElement.textContent = "00";

        secondsElement.textContent = "00";

        return;

    }


    // Calcular días, horas, minutos y segundos.

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );


    // Mostrar resultados con dos dígitos.

    daysElement.textContent = String(days).padStart(2, "0");

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");

}


// Actualizar inmediatamente.

updateCountdown();


// Actualizar cada segundo.

setInterval(updateCountdown, 1000);


/* =====================================================
   5. BOTÓN DE CONTROL MUSICAL
===================================================== */

function updateMusicButton() {

    if (weddingAudio.paused) {

        musicIcon.textContent = "♫";

        musicToggle.setAttribute(
            "aria-label",
            "Reproducir música"
        );

    } else {

        musicIcon.textContent = "Ⅱ";

        musicToggle.setAttribute(
            "aria-label",
            "Pausar música"
        );

    }

}


musicToggle.addEventListener("click", async function () {

    // Si la música está pausada, reproducirla.

    if (weddingAudio.paused) {

        try {

            await weddingAudio.play();

        } catch (error) {

            console.warn(
                "No se pudo reproducir la música:",
                error
            );

        }

    } else {

        // Si está sonando, pausarla.

        weddingAudio.pause();

    }

    updateMusicButton();

});


/* =====================================================
   6. ACTUALIZAR ESTADO DEL BOTÓN
===================================================== */

weddingAudio.addEventListener(
    "play",
    updateMusicButton
);

weddingAudio.addEventListener(
    "pause",
    updateMusicButton
);


/* =====================================================
   7. FINALIZACIÓN
===================================================== */

console.log(
    "Invitación de Felipe y Marianela cargada correctamente."
);
