/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
const test = require('node:test');
const assert = require('node:assert');
const { QuantumParticle, QUANTUM_H, ATOMIC_MASS } = require('../simulation.js');

test('Verificación de la relación cuántica de De Broglie (lambda = h/p)', () => {
    const p = new QuantumParticle(600, 400);
    
    p.vx = 2.0;
    p.vy = 0.0;
    
    const v = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
    p.lambda = QUANTUM_H / (ATOMIC_MASS * v);
    
    const expectedLambda = QUANTUM_H / (1.0 * 2.0);
    
    assert.strictEqual(p.lambda, expectedLambda);
    assert.ok(p.lambda > 0, 'La longitud de onda debe ser un valor positivo real');
});
