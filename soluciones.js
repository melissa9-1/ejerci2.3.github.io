// --- Ejercicio 5: Área de un rectángulo ---
function calcularArea() {
    const b = parseFloat(document.getElementById("base").value);
    const h = parseFloat(document.getElementById("altura").value);
    if (!isNaN(b) && !isNaN(h)) {
        document.getElementById("res5").innerText = `Área del rectángulo: ${b * h}`;
    }
}

// --- Ejercicio 6: Grados Celsius a Fahrenheit ---
function convertirTemp() {
    const c = parseFloat(document.getElementById("celsius").value);
    if (!isNaN(c)) {
        const f = (c * 9/5) + 32;
        document.getElementById("res6").innerText = `${c} °C equivale a ${f.toFixed(2)} °F`;
    }
}

// --- Ejercicio 7: Descuento de un producto ---
function aplicarDescuento() {
    const precio = parseFloat(document.getElementById("precio").value);
    const desc = parseFloat(document.getElementById("desc").value);
    
    if (!isNaN(precio) && !isNaN(desc)) {
        const ahorro = precio * (desc / 100);
        const final = precio - ahorro;
        document.getElementById("res7").innerHTML = 
            `Ahorro: S/ ${ahorro.toFixed(2)} <br> Precio Final: S/ ${final.toFixed(2)}`;
    }
}

// --- Ejercicio 8: Tabla de multiplicar ---
function generarTabla() {
    const num = parseInt(document.getElementById("numTabla").value);
    if (!isNaN(num)) {
        let tabla = "";
        for (let i = 1; i <= 10; i++) {
            tabla += `${num} x ${i} = ${num * i} <br>`;
        }
        document.getElementById("res8").innerHTML = tabla;
    }
}

// --- Ejercicio 9: Contar números pares ---
function contarPares() {
    const input = document.getElementById("listaNumeros").value;
    // Convertimos el texto "4,7,10" en un array de números [4, 7, 10]
    const arrayNumeros = input.split(',').map(Number);
    
    let contador = 0;
    arrayNumeros.forEach(n => {
        if (!isNaN(n) && n !== 0 && n % 2 === 0) {
            contador++;
        }
    });
    
    document.getElementById("res9").innerText = `Encontré ${contador} números pares.`;
}



// --- Ejercicio 10: Evaluar nivel de rendimiento ---
function evaluarRendimiento() {
    const promedio = parseFloat(document.getElementById("promedioEstudiante").value);
    let nivel = "";

    if (isNaN(promedio) || promedio < 0 || promedio > 20) {
        nivel = "Por favor, ingresa un promedio válido entre 0 y 20.";
    } else if (promedio >= 17) {
        nivel = "Nivel de rendimiento: Excelente";
    } else if (promedio >= 14) {
        nivel = "Nivel de rendimiento: Bueno";
    } else if (promedio >= 11) {
        nivel = "Nivel de rendimiento: Regular";
    } else {
        nivel = "Nivel de rendimiento: Bajo";
    }

    document.getElementById("res10").innerText = nivel;
}