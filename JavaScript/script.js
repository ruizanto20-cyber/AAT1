
 
 const preguntas = [
    "Nombre completo",
    "¿Cuántos años tienes?",
    "Experiencia laboral (años)",
    "¿Eres mayor de edad? (si/no)",
    "¿Estado civil? (casado/soltero)",
    "¿Tienes estudios universitarios? (si/no)",
    "¿Te interesa trabajar en la empresa? (si/no)",
    "Disponibilidad de tiempo",
    "¿Sabes manejar vehículo? (si/no)",
    "¿Dónde vives?",
    "¿Tienes experiencia como programador? (si/no)",
    "Pretensión salarial"
];

let respuestas = [];
let index = 0;

 
let tiempo = 240;
let intervalo;

 
iniciarTimer();
mostrarPregunta();

function iniciarTimer() {
    intervalo = setInterval(() => {
        tiempo--;

        let min = Math.floor(tiempo / 60);
        let seg = tiempo % 60;

        document.getElementById("timer").innerText =
            `Tiempo: ${min}:${seg < 10 ? "0" + seg : seg}`;

        if (tiempo <= 0) {
            clearInterval(intervalo);
            finalizar();
        }
    }, 1000);
}

function mostrarPregunta() {
    document.getElementById("pregunta").innerText = preguntas[index];
    document.getElementById("respuesta").value = "";
}

function validar(respuesta) {
    if (respuesta.trim() === "") return false;

 
    if (index === 1 || index === 2) {
        if (isNaN(respuesta)) return false;
    }

    if ([3,5,6,8,10].includes(index)) {
        if (respuesta.toLowerCase() !== "si" && respuesta.toLowerCase() !== "no") {
            return false;
        }
    }

    if (index === 4) {
        if (respuesta.toLowerCase() !== "casado" && respuesta.toLowerCase() !== "soltero") {
            return false;
        }
    }

    return true;
}

function siguientePregunta() {
    let input = document.getElementById("respuesta").value;
    let mensaje = document.getElementById("mensaje");

    if (!validar(input)) {
        mensaje.innerText = "❌ Respuesta no válida";
        mensaje.style.color = "red";
        return;
    }

    mensaje.innerText = "✅ Respuesta válida";
    mensaje.style.color = "green";

    respuestas.push(input);
    index++;

    if (index < preguntas.length) {
        mostrarPregunta();
    } else {
        finalizar();
    }
}

function finalizar() {
    clearInterval(intervalo);

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "<h3>Resultados:</h3>";

 
    for (let i = 0; i < preguntas.length; i++) {
        resultado.innerHTML += `<p><strong>${preguntas[i]}:</strong> ${respuestas[i]}</p>`;
    }
 
    let i = 0;
    let experiencia = 0;

    while (i < respuestas.length) {
        if (i === 2) {
            experiencia = parseFloat(respuestas[i]);
        }
        i++;
    }
 
    if (experiencia > 3) {
        resultado.innerHTML += "<p style='color:green'><strong>✔ Aplica para la plaza</strong></p>";
    } else {
        resultado.innerHTML += "<p style='color:red'><strong>❌ No aplica para la plaza</strong></p>";
    }
}

function reiniciar() {
    respuestas = [];
    index = 0;
    tiempo = 240;

    clearInterval(intervalo);
    iniciarTimer();

    document.getElementById("resultado").innerHTML = "";
    document.getElementById("mensaje").innerText = "";

    mostrarPregunta();
}


