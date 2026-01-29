document.querySelector("#btnA1").addEventListener("click", function () {
    const resultadoApartado1 = document.querySelector("#a1");

    const precio = 14.33;
    let cantidad = 4;

    let totalInicial = precio * cantidad;

    resultadoApartado1.innerHTML = `
        <strong>Valores iniciales</strong><br>
        Precio: ${precio} €<br>
        Cantidad: ${cantidad}<br>
        Total: ${totalInicial.toFixed(2)} €<br><br>
    `;

    cantidad++;
    let totalIncrementado = precio * cantidad;

    resultadoApartado1.innerHTML += `
        <strong>Tras incrementar la cantidad</strong><br>
        Nueva cantidad: ${cantidad}<br>
        Nuevo total: ${totalIncrementado.toFixed(2)} €
    `;
});

document.querySelector("#btnA2").addEventListener("click", function () {
    const resultadoApartado2 = document.querySelector("#a2");

    const edad = 20;
    const tieneCarnet = true;

    const esMayorEdad = edad >= 18;
    const puedeConducir = esMayorEdad && tieneCarnet;

    resultadoApartado2.innerHTML = `
        Edad: ${edad}<br>
        ¿Es mayor de edad?: ${esMayorEdad}<br>
        ¿Tiene carnet?: ${tieneCarnet}<br>
        <strong>¿Puede conducir?: ${puedeConducir}</strong>
    `;
});

document.querySelector("#btnA3").addEventListener("click", function () {
    const resultadoApartado3 = document.querySelector("#a3");

    let x = 5;
    let y = x++;

    resultadoApartado3.innerHTML = `
        <strong>Usando x++</strong><br>
        x: ${x}<br>
        y: ${y}<br><br>
    `;

    x = 5;
    y = ++x;

    resultadoApartado3.innerHTML += `
        <strong>Usando ++x</strong><br>
        x: ${x}<br>
        y: ${y}<br><br>
    `;

    let resultadoSinParentesis = 5 + 3 * 2;
    let resultadoConParentesis = (5 + 3) * 2;

    resultadoApartado3.innerHTML += `
        <strong>Prioridad de operadores</strong><br>
        5 + 3 * 2 = ${resultadoSinParentesis}<br>
        (5 + 3) * 2 = ${resultadoConParentesis}
    `;
});

document.querySelector("#btnA4").addEventListener("click", function () {
    const resultadoApartado4 = document.querySelector("#a4");

    const texto = "El número es ";
    const numero = 10;

    const resultado = texto + numero;

    resultadoApartado4.innerHTML = `
        Resultado de la concatenación: ${resultado}<br>
        Tipo del resultado: ${typeof resultado}
    `;
});
