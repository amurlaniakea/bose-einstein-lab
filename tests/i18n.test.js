/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { i18n } = require('../simulation.js');

test('i18n: ES, EN y FR tienen exactamente las mismas claves', () => {
    const base = Object.keys(i18n.es).sort();
    for (const lang of ['en', 'fr']) {
        assert.deepStrictEqual(Object.keys(i18n[lang]).sort(), base, `claves distintas en ${lang}`);
    }
});

test('i18n: ninguna cadena está vacía', () => {
    for (const lang of Object.keys(i18n)) {
        for (const [key, value] of Object.entries(i18n[lang])) {
            assert.ok(typeof value === 'string' && value.trim().length > 0, `${lang}.${key} vacía`);
        }
    }
});

test('i18n: ningún idioma habla de interferencia constructiva (el BEC es ocupación del estado fundamental)', () => {
    for (const lang of Object.keys(i18n)) {
        assert.doesNotMatch(i18n[lang].txtTheory, /constructiv/i, `${lang}.txtTheory`);
    }
});

test('index.html: cada id que rellena updateUIStrings existe', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const ids = ['mainTitle', 'lblViewClassic', 'lblViewAnalysis', 'sumData', 'sumTheory', 'txtData', 'txtTheory',
        'sumISM', 'txtISM', 'lblEq', 'eqNameDb', 'eqNameFr', 'eqNameSp', 'eqNoteSp', 'eqNameHm', 'eqNameCr', 'eqScope'];
    for (const id of ids) assert.match(html, new RegExp(`id="${id}"`), `falta id="${id}" en index.html`);
});

test('index.html: las ecuaciones van en MathML dentro de un <details> plegado', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.match(html, /<details id="panelEq">/, 'falta el plegable de ecuaciones');
    assert.doesNotMatch(html, /<details id="panelEq" open/, 'el plegable debe empezar cerrado');
    const mathCount = (html.match(/<math /g) || []).length;
    assert.ok(mathCount >= 7, `se esperaban >= 7 fórmulas MathML, hay ${mathCount}`);
});
