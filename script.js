function calcular() {

    let materiales =
        parseFloat(document.getElementById("materiales").value) || 0;

    let horas =
        parseFloat(document.getElementById("horas").value) || 0;

    let metaMensual =
        parseFloat(document.getElementById("metaMensual").value) || 0;

    let horasMes =
        parseFloat(document.getElementById("horasMes").value) || 160;

    let dificultad =
        parseFloat(document.getElementById("dificultad").value);

    let urgente =
        document.getElementById("urgente").checked;

    let valorHora = metaMensual / horasMes;

    let manoObra = valorHora * horas;

    let costoBase = materiales + manoObra;

    costoBase *= dificultad;

    if (urgente) {
        costoBase *= 1.25;
    }

    let minimo = costoBase;
    let recomendado = costoBase * 1.30;
    let premium = costoBase * 1.60;

    document.getElementById("precioMinimo").innerText =
        "$" + minimo.toFixed(0);

    document.getElementById("precioIdeal").innerText =
        "$" + recomendado.toFixed(0);

    document.getElementById("precioPremium").innerText =
        "$" + premium.toFixed(0);

    document.getElementById("diagnostico").innerText =
        `Tu tiempo vale aproximadamente $${valorHora.toFixed(2)} por hora.
        Si cobras menos del precio mínimo, estarías sacrificando rentabilidad.`;

    document.getElementById("resultado")
        .classList.remove("oculto");
}