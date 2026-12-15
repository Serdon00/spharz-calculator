// 1. Chwazi ekran kalkilatris la
const display = document.getElementById("result");

// 2. Chwazi tout bouton yo
const buttons = document.querySelectorAll("button");

// 3. Inisyalize ekspresyon kalkil la
let expression = "";

// 4. Fonksyon pou jere bouton yo
buttons.forEach(button => {

button.addEventListener("click", () => {

    const value = button.textContent;

    // Efase tout kalkil la
    if (value === "AC") {
        expression = "";
        display.value = "0";
    }

    // Efase dènye karaktè a
    else if (value === "DEL") {
        expression = expression.slice(0, -1);
        display.value = expression || "0";
    }

    // Fè kalkil la
    else if (value === "=") {

        try {

            const result = Function(
                '"use strict"; return (' + expression + ')'
            )();

            if (!Number.isFinite(result)) {
                throw new Error("Calcul impossible");
            }

            expression = String(result);
            display.value = expression;

        } catch (error) {

            display.value = "Erreur";
            expression = "";

        }
    }

    // Ajoute chif oswa operasyon
    else {

        let symbol = value;

        if (value === "×") symbol = "*";
        if (value === "÷") symbol = "/";
        if (value === "−") symbol = "-";

        expression += symbol;
        display.value = expression;
    }

});

});if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register(
            "./service-worker.js"
        )
        .then(registration => {
            console.log("Spharz Calculator PWA ready!");
        })
        .catch(error => {
            console.log("Service Worker error:", error);
        });

    });

}