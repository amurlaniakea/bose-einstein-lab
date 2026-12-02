/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
const test = require('node:test');
const assert = require('node:assert');
const { createFixedStepper } = require('../simulation.js');

function totalSteps(hz, seconds) {
    const stepsFor = createFixedStepper();
    let total = 0;
    const frames = Math.round(hz * seconds);
    for (let i = 0; i <= frames; i++) total += stepsFor(i * (1000 / hz));
    return total;
}

test('Paso fijo: ~60 pasos por segundo con 30, 60, 120 y 144 Hz', () => {
    for (const hz of [30, 60, 120, 144]) {
        const total = totalSteps(hz, 10);
        assert.ok(Math.abs(total - 600) <= 2, `${hz} Hz -> ${total} pasos en 10 s`);
    }
});

test('Paso fijo: el primer fotograma no ejecuta pasos', () => {
    assert.strictEqual(createFixedStepper()(1234), 0);
});

test('Paso fijo: tras una pausa larga se limita el número de pasos', () => {
    const stepsFor = createFixedStepper(1000 / 60, 5);
    stepsFor(0);
    assert.ok(stepsFor(60000) <= 5);
    assert.ok(stepsFor(60000 + 16.7) <= 1);
});
