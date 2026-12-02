/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/

const QUANTUM_H = 6.626;      
const ATOMIC_MASS = 1.0;      
const BOLTZMANN_K = 1.0;      
const TC = 150;               

const i18n = {
    es: {
        title: "Laboratorio de Condensación Bose-Einstein",
        tempLabel: "Temperatura (T):",
        avgLambda: "λ_dB Promedio:",
        condensedFraction: "Fracción Condensada:",
        distTitle: "Distribución de Velocidades f(v)",
        vClassic: "1. Vista Macroscópica Clásica (Nubes de De Broglie)",
        vAnalysis: "2. Análisis Cuántico Avanzado (Segregación de Fase y Momentos)",
        sumData: "📊 Panel de Datos",
        sumTheory: "🔬 Explicaciones",
        txtData: "• Masa Atómica: 1.0 u\n• Temp. Crítica (Tc): 150 K\n• Estado de Agregación:\n  T > Tc -> Gas Térmico Clásico\n  T <= Tc -> Condensado Cuántico\n• Potencial de Confinamiento:\n  Pozo Armónico V(r) = 1/2 k r²",
        txtTheory: "A altas temperaturas, los átomos se mueven como esferas clásicas. Al enfriarse, su naturaleza ondulatoria emerge: la longitud de onda de De Broglie (λ_dB = h/p) se expande.\n\nAl cruzar los 150 K, las funciones de onda individuales se solapan macroscópicamente, perdiendo su identidad y ocupando macroscópicamente un único estado cuántico global (Superátomo)."
    },
    en: {
        title: "Bose-Einstein Condensation Lab",
        tempLabel: "Temperature (T):",
        avgLambda: "Average λ_dB:",
        condensedFraction: "Condensed Fraction:",
        distTitle: "Velocity Distribution f(v)",
        vClassic: "1. Classical Macroscopic View (De Broglie Clouds)",
        vAnalysis: "2. Advanced Quantum Analysis (Phase Segregation & Momenta)",
        sumData: "📊 Data Panel",
        sumTheory: "🔬 Explanations",
        txtData: "• Atomic Mass: 1.0 u\n• Critical Temp. (Tc): 150 K\n• Aggregation State:\n  T > Tc -> Classical Thermal Gas\n  T <= Tc -> Quantum Condensate\n• Confinement Potential:\n  Harmonic Well V(r) = 1/2 k r²",
        txtTheory: "At high temperatures, atoms behave as classical spheres. As the system cools, their wave nature emerges: the De Broglie wavelength (λ_dB = h/p) expands.\n\nBelow 150 K, individual wavefunctions overlap macroscopically, losing identity and macroscopically occupying a single global quantum state (Superatom)."
    },
    fr: {
        title: "Lab de Condensation de Bose-Einstein",
        tempLabel: "Température (T):",
        avgLambda: "λ_dB Moyenne:",
        condensedFraction: "Fraction Condensée:",
        distTitle: "Distribution de Vitesses f(v)",
        vClassic: "1. Vue Macroscopique Classique (Nuages de De Broglie)",
        vAnalysis: "2. Analyse Quantique Avancée (Ségrégation de Phase et Moments)",
        sumData: "📊 Panneau de Données",
        sumTheory: "🔬 Explications",
        txtData: "• Masse Atomique: 1.0 u\n• Temp. Critique (Tc): 150 K\n• État d'Agrégation:\n  T > Tc -> Gaz Thermique Classique\n  T <= Tc -> Condensat Quantique\n• Potentiel de Confinement:\n  Puits Harmonique V(r) = 1/2 k r²",
        txtTheory: "À haute température, les atomes agissent comme des sphères classiques. En refroidissant, leur nature ondulatoire émerge: la longueur d'onde de De Broglie (λ_dB = h/p) s'étend.\n\nSous 150 K, les fonctions d'onde se chevauchent, perdant leur identité et occupant de façon macroscopique un seul état quantique global (Superatome)."
    }
};

let currentLang = 'es';

// Fraccion condensada (%) de un gas ideal de bosones en una trampa armonica 2D:
// N0/N = 1 - (T/Tc)^2 para T < Tc, y 0 en caso contrario.
function condensedFractionPercent(T, tc = TC) {
    if (!(T < tc)) return 0;
    const ratio = Math.max(T, 0) / tc;
    return Math.floor((1 - Math.pow(ratio, 2)) * 100);
}

// Paso fijo: devuelve cuantos pasos de simulacion toca ejecutar en este fotograma,
// de modo que la animacion avance igual en pantallas de 60, 120 o 144 Hz.
function createFixedStepper(stepMs = 1000 / 60, maxSteps = 5) {
    let last = null;
    let acc = 0;
    return function stepsFor(now) {
        if (last === null) { last = now; return 0; }
        acc += Math.min(now - last, 250);
        last = now;
        let n = Math.floor(acc / stepMs);
        if (n > maxSteps) { n = maxSteps; acc = 0; } else { acc -= n * stepMs; }
        return n;
    };
}

class QuantumParticle {
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.resetPosition();
        this.vx = 0;
        this.vy = 0;
        this.lambda = 0;
        this.isCondensed = false;
    }

    resetPosition() {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.sqrt(-2 * Math.log(Math.random() || 1)) * 40;
        this.x = this.w / 2 + Math.cos(angle) * r;
        this.y = this.h / 2 + Math.sin(angle) * r;
    }

    updatePhysics(T, condensedFraction) {
        this.isCondensed = (Math.random() * 100) < condensedFraction;
        if (this.isCondensed) {
            this.vx = (Math.random() - 0.5) * 0.1;
            this.vy = (Math.random() - 0.5) * 0.1;
            this.lambda = 50.0; 
        } else {
            const sigma = Math.sqrt(BOLTZMANN_K * T / ATOMIC_MASS) * 0.5;
            const angle = Math.random() * Math.PI * 2;
            const r = Math.sqrt(-2 * Math.log(Math.random() || 1)) * sigma;
            this.vx = Math.cos(angle) * r;
            this.vy = Math.sin(angle) * r;
            const v = Math.sqrt(this.vx * this.vx + this.vy * this.vy) || 0.01;
            this.lambda = Math.min(45, QUANTUM_H / (ATOMIC_MASS * v));
        }
    }

    move() {
        this.x += this.vx;
        this.y += this.vy;
        const kArmonico = 0.008;
        this.vx -= kArmonico * (this.x - this.w / 2);
        this.vy -= kArmonico * (this.y - this.h / 2);
    }
}

class BoseEinsteinSimulation {
    constructor(simCanvasId, macroCanvasId, chartCanvasId) {
        this.canvas = document.getElementById(simCanvasId);
        this.macroCanvas = document.getElementById(macroCanvasId);
        this.chartCanvas = document.getElementById(chartCanvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.mCtx = this.macroCanvas ? this.macroCanvas.getContext('2d') : null;
        
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        this.particles = [];
        this.numParticles = 140;
        this.temperature = 300;
        this.condensedFraction = 0;
        this.init();
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push(new QuantumParticle(this.width, this.height));
        }
        this.recalculateThermodynamics();
    }

    recalculateThermodynamics() {
        this.condensedFraction = condensedFractionPercent(this.temperature, TC);
        this.particles.forEach(p => p.updatePhysics(this.temperature, this.condensedFraction));
    }

    setTemperature(T) {
        this.temperature = T;
        this.recalculateThermodynamics();
    }

    step() {
        this.ctx.fillStyle = 'rgba(2, 6, 23, 0.25)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        let totalLambda = 0;
        this.particles.forEach(p => {
            p.move();
            totalLambda += p.lambda;
            const radius = p.lambda * 1.5;
            const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
            grad.addColorStop(0, 'rgba(34, 197, 94, 0.4)');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            this.ctx.fillStyle = grad;
            this.ctx.beginPath(); this.ctx.arc(p.x, p.y, radius, 0, Math.PI * 2); this.ctx.fill();
            this.ctx.fillStyle = '#22c55e';
            this.ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        });

        if (this.mCtx) {
            const mw = this.macroCanvas.width;
            const mh = this.macroCanvas.height;
            this.mCtx.fillStyle = 'rgba(2, 6, 23, 0.25)';
            this.mCtx.fillRect(0, 0, mw, mh);
            this.particles.forEach(p => {
                const mx = p.x * (mw / this.width);
                const my = p.y * (mh / this.height);
                const radius = p.lambda * 1.0;
                const grad = this.mCtx.createRadialGradient(mx, my, 0, mx, my, radius);
                if (p.isCondensed) {
                    grad.addColorStop(0, 'rgba(56, 189, 248, 0.5)');
                    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                } else {
                    grad.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
                    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                }
                this.mCtx.fillStyle = grad;
                this.mCtx.beginPath(); this.mCtx.arc(mx, my, radius, 0, Math.PI * 2); this.mCtx.fill();
                this.mCtx.fillStyle = p.isCondensed ? '#38bdf8' : '#22c55e';
                this.mCtx.fillRect(mx - 1, my - 1, 2, 2);
            });
        }

        const avgLambda = totalLambda / this.numParticles;
        document.getElementById('statLambda').textContent = avgLambda.toFixed(2);
        document.getElementById('statFraction').textContent = this.condensedFraction;
        this.renderVelocityChart();
    }

    renderVelocityChart() {
        if (!this.chartCanvas) return;
        const ctx = this.chartCanvas.getContext('2d');
        const w = this.chartCanvas.width;
        const h = this.chartCanvas.height;
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(30, 10); ctx.lineTo(30, h - 20); ctx.lineTo(w - 10, h - 20); ctx.stroke();

        const numBins = 25;
        const bins = new Array(numBins).fill(0);
        this.particles.forEach(p => {
            const v = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            const binIndex = Math.min(numBins - 1, Math.floor((v / 12.0) * numBins));
            bins[binIndex]++;
        });

        ctx.strokeStyle = this.temperature < TC ? '#38bdf8' : '#22c55e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const cw = w - 40; const ch = h - 30; const max = Math.max(...bins, 1);
        bins.forEach((count, i) => {
            const x = 30 + (i * (cw / numBins));
            const y = (h - 20) - (count / max) * ch;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.fillStyle = '#64748b'; ctx.font = '9px monospace';
        ctx.fillText(i18n[currentLang].distTitle, 40, 20);
    }
}

function updateUIStrings() {
    const strings = i18n[currentLang];
    document.getElementById('mainTitle').textContent = strings.title;
    document.documentElement.lang = currentLang;
    document.title = strings.title;
    document.getElementById('lblViewClassic').textContent = strings.vClassic;
    document.getElementById('lblViewAnalysis').textContent = strings.vAnalysis;
    document.getElementById('sumData').textContent = strings.sumData;
    document.getElementById('sumTheory').textContent = strings.sumTheory;
    document.getElementById('txtData').textContent = strings.txtData;
    document.getElementById('txtTheory').textContent = strings.txtTheory;
    const tempVal = document.getElementById('tempVal')?.textContent || '300';
    document.getElementById('lblTemp').innerHTML = `${strings.tempLabel} <span id="tempVal">${tempVal}</span> K`;
    document.getElementById('lblStatLambda').innerHTML = `${strings.avgLambda} <span id="statLambda" class="stat-val">0.00</span> nm`;
    document.getElementById('lblStatFraction').innerHTML = `${strings.condensedFraction} <span id="statFraction" class="stat-val">0</span> %`;
}

if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        const sim = new BoseEinsteinSimulation('simCanvas', 'macroCanvas', 'chartCanvas');
        const slider = document.getElementById('tempSlider');
        const langSelect = document.getElementById('langSelect');
        if (slider) {
            slider.addEventListener('input', (e) => {
                const T = parseInt(e.target.value, 10);
                document.getElementById('tempVal').textContent = T;
                sim.setTemperature(T);
            });
        }
        if (langSelect) {
            langSelect.value = currentLang; updateUIStrings();
            langSelect.addEventListener('change', (e) => { currentLang = e.target.value; updateUIStrings(); });
        }
        const stepsFor = createFixedStepper();
        function frame(now) {
            if (sim) {
                const n = stepsFor(now);
                for (let i = 0; i < n; i++) sim.step();
            }
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    });
} else {
    module.exports = { QuantumParticle, QUANTUM_H, ATOMIC_MASS, BOLTZMANN_K, TC, condensedFractionPercent, createFixedStepper };
}
