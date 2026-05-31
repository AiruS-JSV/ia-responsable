const botonCalcular = document.getElementById("calcular");
const inputConsultas = document.getElementById("consultas");
const resultado = document.getElementById("resultado");

botonCalcular.addEventListener("click", function () {
    let consultasDia = Number(inputConsultas.value);

    if (consultasDia < 0 || inputConsultas.value === "") {
        resultado.textContent = "Introduce un número válido de consultas.";
        return;
    }

    let consultasMes = consultasDia * 30;

    resultado.innerHTML = `
        Realizas aproximadamente <strong>${consultasMes}</strong> consultas de IA al mes.<br>
        Consejo: intenta agrupar tus preguntas, evitar repeticiones y usar la IA solo cuando sea realmente útil.
    `;

    if (consultasDia >= 20) {
        resultado.innerHTML += "<br><br>Tu uso es alto. Podrías reducirlo planificando mejor tus consultas.";
    } else if (consultasDia >= 5) {
        resultado.innerHTML += "<br><br>Tu uso es moderado. Vas bien, pero todavía puedes optimizarlo.";
    } else {
        resultado.innerHTML += "<br><br>Tu uso es bajo. Mantener hábitos digitales responsables ayuda al planeta.";
    }
});
