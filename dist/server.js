"use strict";
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (
          !desc ||
          ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)
        ) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }
    : function (o, v) {
        o["default"] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  (function () {
    var ownKeys = function (o) {
      ownKeys =
        Object.getOwnPropertyNames ||
        function (o) {
          var ar = [];
          for (var k in o)
            if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
          return ar;
        };
      return ownKeys(o);
    };
    return function (mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null)
        for (var k = ownKeys(mod), i = 0; i < k.length; i++)
          if (k[i] !== "default") __createBinding(result, mod, k[i]);
      __setModuleDefault(result, mod);
      return result;
    };
  })();
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const wasm = __importStar(require("../rust-crate/pkg/prime_calc"));
const app = (0, express_1.default)();
const PORT = 8080;
// Middleware für JSON-Parsing
app.use(express_1.default.json());
// Statische Dateien (CSS, JS, HTML)
app.use(express_1.default.static("public"));
// Route zur Berechnung von Primzahlen
app.get("/primes/:n", async (req, res) => {
  try {
    const n = parseInt(req.params.n, 10);
    if (isNaN(n) || n < 0) {
      return res
        .status(400)
        .json({ error: "Bitte geben Sie eine positive Zahl ein." });
    }
    if (n > 1000000) {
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
