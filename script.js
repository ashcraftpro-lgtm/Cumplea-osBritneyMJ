let preguntaActual = 0;
let seleccionadas = [];
let errores = 0;

const sonidoOk = new Audio("./audio/correcto.mp3");
const sonidoBad = new Audio("./audio/error.mp3");

function playSound(audio) {
    audio.pause();
    audio.currentTime = 0;
    audio.play().catch(() => {});
}

const preguntas = [
    {
        tipo: "radio",
        pregunta: "¿Desde cuando ya nos conocemos?",
        opciones: ["Tinder", "Facebook", "Instagram", "Whatsapp"],
        correcta: ["Facebook"],
        imgOk: "img/img1.jpeg"
    },
    {
        tipo: "radio",
        pregunta: "¿Desde que edad ya nos conocemos?",
        opciones: ["17", "11", "18", "15"],
        correcta: ["11"],
        imgOk: "img/img1.jpeg"
    },
    {
        tipo: "multi",
        pregunta: "¿Que recordamos en minecraft? (2 opciones)",
        opciones: [
            "Hacer una casa",
            "El puente de I love you",
            "Ir al end",
            "Cuando me caí a una cueva"
        ],
        correcta: [
            "Cuando me caí a una cueva",
            "El puente de I love you"
        ],
        imgOk: "img/img1.jpeg"
    },
    {
        tipo: "radio",
        pregunta: "¿Cómo se llama mi gata?",
        opciones: ["Peluche", "Rubi", "Pelusa", "Spidercat", "Cuy"],
        correcta: ["Rubi"],
        imgOk: "img/img1.jpeg"
    },
    {
        tipo: "radio",
        pregunta: "¿Qué serás de mí?",
        opciones: ["Tu desconocida", "Tu esposa", "Tu amiga", "Tu patrona 737"],
        correcta: ["Tu esposa", "Tu patrona 737"],
        imgOk: "img/img1.jpeg"
    }
];

function iniciarTest() {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("test").style.display = "block";
    mostrarPregunta();
}

function actualizarProgreso() {
    let progreso = (preguntaActual / preguntas.length) * 100;
    document.getElementById("progreso").style.width = progreso + "%";
}

function mostrarPregunta() {
    seleccionadas = [];
    errores = 0;

    document.getElementById("mensajeError").style.display = "none";

    const p = preguntas[preguntaActual];

    actualizarProgreso();

    document.getElementById("nivel").innerText = "Pregunta " + (preguntaActual + 1);
    document.getElementById("pregunta").innerText = p.pregunta;

    const contenedor = document.getElementById("opciones");
    contenedor.innerHTML = "";

    p.opciones.sort(() => Math.random() - 0.5);

    p.opciones.forEach(op => {
        const btn = document.createElement("button");
        btn.className = "opcion";
        btn.innerText = op;

        btn.onclick = () => seleccionar(btn, op, p);

        contenedor.appendChild(btn);
    });

    document.getElementById("imagenPregunta").style.display = "none";
}

function seleccionar(btn, opcion, p) {

    if (p.tipo === "radio") {
        seleccionadas = [opcion];
        document.querySelectorAll(".opcion").forEach(b => b.classList.remove("seleccionado"));
        btn.classList.add("seleccionado");
    } else {
        if (seleccionadas.includes(opcion)) {
            seleccionadas = seleccionadas.filter(o => o !== opcion);
            btn.classList.remove("seleccionado");
        } else {
            if (seleccionadas.length < 2) {
                seleccionadas.push(opcion);
                btn.classList.add("seleccionado");
            }
        }
    }

    validarRespuesta(p);
}

function validarRespuesta(p) {
    let correcto = false;

    if (p.tipo === "multi") {
        if (seleccionadas.length < 2) return;
        correcto = p.correcta.every(r => seleccionadas.includes(r)) &&
                   seleccionadas.length === p.correcta.length;
    } else {
        correcto = p.correcta.includes(seleccionadas[0]);
    }

    const img = document.getElementById("imagenPregunta");
    const mensaje = document.getElementById("mensajeError");

    if (correcto) {
        playSound(sonidoOk);
        img.src = p.imgOk;
        img.style.display = "block";

        setTimeout(() => {
            preguntaActual++;
            if (preguntaActual >= preguntas.length) {
                document.getElementById("test").style.display = "none";
                document.getElementById("final").style.display = "block";
                escribirTexto();
                return;
            }
            mostrarPregunta();
        }, 800);

    } else {
        errores++;
        playSound(sonidoBad);

        if (errores >= 2) {
            img.src = "img/puñete.jpg";
            mensaje.style.display = "block";
        } else {
            img.src = "img/enojado.jpg";
        }

        img.style.display = "block";
    }
}

// TEXTO COMPLETO
const texto = `Querida britney te conozco desde los 11 y vivi muchas cosas contigo a travez de una pantalla pero asi tenemos muchas historias y una bonita y natural conexion en pensamientos e ideas hasta en locuras te lo dice alguien que maduro y ya sabe que esta bien y que esta mal y me alegra que tambien habras crecido mucho hasta en tu forma de pensar quizas no seas como quieras que seas pero cambiaste y lo hiciste para bien japonesa bella desde que te conoci siempre supe que eras y seras una gran mujer y eso lo veo en cada esfuerzo hasta ahora haciendo tus cosas hasta con tu propio corazón :))) eres y seras mi MJ de mi corazon estoy orgulloso de ti feliz cumpleaños :333`;

let i = 0;

function escribirTexto() {
    const contenedor = document.getElementById("mensajeFinal");
    contenedor.innerHTML = "";
    i = 0;

    function escribir() {
        if (i < texto.length) {
            contenedor.innerHTML += texto.charAt(i);
            i++;
            setTimeout(escribir, 30);
        } else {
            document.getElementById("btnFinal").style.display = "inline-block";
            document.getElementById("btnCancion").style.display = "inline-block"; // 👈 nuevo
        }
    }

    escribir();
}

function mostrarVideo() {
    document.getElementById("videoFinal").style.display = "block";
}
function mostrarCancion() {
    document.getElementById("videoCancion").style.display = "block";
}