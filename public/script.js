async function calculatePrimes() {
  const input = document.getElementById("numberInput");
  const result = document.getElementById("result");
  const number = parseInt(input.value);

  if (!number || number < 2) {
    result.innerHTML =
      '<div class="error">Bitte geben Sie eine gültige Zahl ≥ 2 ein</div>';
    return;
  }

  if (number > 1000000) {
    result.innerHTML =
      '<div class="error">Zahl darf nicht größer als 1.000.000 sein</div>';
    return;
  }

  result.innerHTML = '<div class="loading">Berechne Primzahlen...</div>';

  try {
    const response = await fetch(`/primes/${number}`);
    const data = await response.json();

    if (response.ok) {
      const primes = data.primes;
      const count = primes.length;

      // Konvertiere WebAssembly-Vektor zu Array
      const primesArray = Object.values(primes);

      let html = `<h3>Primzahlen bis ${number}:</h3>`;
      html += `<p>Gefunden: <strong>${count}</strong> Primzahl${
        count !== 1 ? "en" : ""
      }</p>`;
      html += '<div class="primes">';

      primesArray.forEach((prime) => {
        html += `<span class="prime">${prime}</span>`;
      });

      html += "</div>";
      result.innerHTML = html;
    } else {
      result.innerHTML = `<div class="error">${data.error}</div>`;
    }
  } catch (error) {
    result.innerHTML = '<div class="error">Fehler bei der Berechnung</div>';
    console.error("Error:", error);
  }
}

// Enter-Taste unterstützen
document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("numberInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        calculatePrimes();
      }
    });
});
