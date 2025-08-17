import express, { Request, Response } from "express";
import * as wasm from "../rust-crate/pkg/prime_calc";

const app = express();
const PORT = 8080;

// Middleware für JSON-Parsing
app.use(express.json());

// Statische Dateien (CSS, JS, HTML)
app.use(express.static("public"));

// Route zur Berechnung von Primzahlen
app.get("/primes/:n", async (req: Request, res: Response) => {
  try {
    const n = parseInt(req.params.n, 10);
    if (isNaN(n) || n < 0) {
      return res
        .status(400)
        .json({ error: "Bitte geben Sie eine positive Zahl ein." });
    }
    if (n > 1_000_000) {
      return res
        .status(400)
        .json({ error: "n darf nicht größer als 1.000.000 sein." });
    }

    // Aufruf der Rust-Funktion über WebAssembly
    const primes = wasm.get_primes(n);
    res.json({ primes });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Fehler bei der Berechnung der Primzahlen." });
  }
});

// Server starten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
  console.log(`GUI verfügbar unter http://localhost:${PORT}/`);
});
