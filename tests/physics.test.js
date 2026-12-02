/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
const test = require('node:test');
const assert = require('node:assert');
const { QuantumParticle, QUANTUM_H, ATOMIC_MASS, BOLTZMANN_K, TC, condensedFractionPercent } = require('../simulation.js');

// Ejecuta fn con Math.random fijo, para que updatePhysics sea determinista.
function withRandom(value, fn) {
    const original = Math.random;
    Math.random = () => value;
    try { return fn(); } finally { Math.random = original; }
}

test('Fracción condensada: extremos y umbral', () => {
    assert.strictEqual(condensedFractionPercent(0), 100);
    assert.strictEqual(condensedFractionPercent(TC), 0);
    assert.strictEqual(condensedFractionPercent(TC + 100), 0);
});

test('Fracción condensada: N0/N = 1 - (T/Tc)^2 (gas ideal, trampa armónica 2D)', () => {
    assert.strictEqual(condensedFractionPercent(TC / 2), 75);
    assert.strictEqual(condensedFractionPercent(TC / 10), 99);
});

test('Fracción condensada: monótona no creciente y dentro de [0, 100]', () => {
    let previous = Infinity;
    for (let T = 0; T <= 500; T++) {
        const f = condensedFractionPercent(T);
        assert.ok(f >= 0 && f <= 100, `fuera de rango en T=${T}: ${f}`);
        assert.ok(f <= previous, `no monótona en T=${T}`);
        previous = f;
    }
});

test('updatePhysics (térmica): lambda = h/(m v) con la velocidad muestreada', () => {
    const p = new QuantumParticle(600, 400);
    withRandom(0.5, () => p.updatePhysics(300, 0));
    const sigma = Math.sqrt(BOLTZMANN_K * 300 / ATOMIC_MASS) * 0.5;
    const expectedSpeed = Math.sqrt(-2 * Math.log(0.5)) * sigma;
    const v = Math.hypot(p.vx, p.vy);
    assert.ok(Math.abs(v - expectedSpeed) < 1e-9, `v=${v}, esperada=${expectedSpeed}`);
    assert.ok(Math.abs(p.lambda - QUANTUM_H / (ATOMIC_MASS * v)) < 1e-9);
    assert.strictEqual(p.isCondensed, false);
});

test('updatePhysics (térmica): a menor T, mayor lambda; y se satura en 45', () => {
    const hot = new QuantumParticle(600, 400);
    const cold = new QuantumParticle(600, 400);
    const frozen = new QuantumParticle(600, 400);
    withRandom(0.5, () => {
        hot.updatePhysics(600, 0);
        cold.updatePhysics(300, 0);
        frozen.updatePhysics(0.001, 0);
    });
    assert.ok(cold.lambda > hot.lambda);
    assert.strictEqual(frozen.lambda, 45);
});

test('updatePhysics (condensada): partícula lenta con lambda macroscópica', () => {
    const p = new QuantumParticle(600, 400);
    withRandom(0, () => p.updatePhysics(10, 100));
    assert.strictEqual(p.isCondensed, true);
    assert.ok(Math.hypot(p.vx, p.vy) < 0.1);
    assert.strictEqual(p.lambda, 50);
});
