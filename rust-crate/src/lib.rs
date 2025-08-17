use wasm_bindgen::prelude::*;

// Funktion zur Berechnung von Primzahlen bis n mit dem Sieb des Eratosthenes
#[wasm_bindgen]
pub fn get_primes(n: u32) -> Vec<u32> {
    if n < 2 {
        return vec![];
    }

    let mut sieve = vec![true; (n + 1) as usize];
    sieve[0] = false;
    sieve[1] = false;

    for i in 2..=((n as f64).sqrt() as u32) {
        if sieve[i as usize] {
            for j in (i * i..=n).step_by(i as usize) {
                sieve[j as usize] = false;
            }
        }
    }

    (2..=n)
        .filter(|&i| sieve[i as usize])
        .collect()
}

// Konfiguriert den Export für WebAssembly
#[wasm_bindgen]
extern "C" {
    fn alert(s: &str);
}