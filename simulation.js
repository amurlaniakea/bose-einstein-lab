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
        sumISM: "🌌 Espacio interestelar vs BEC",
        txtISM: "El espacio no es «muy frío» en todas partes: el medio interestelar tiene fases desde ~10 K hasta ~10⁶ K, y ninguna alcanza condiciones de BEC.\n\n• Fondo cósmico de microondas: 2.7 K\n• Nubes moleculares frías: ~10 K, ~10⁴ átomos/cm³ (valores típicos)\n• Nube Interestelar Local (donde está el Sol): ~7000 K, ~0.3 átomos/cm³\n• Burbuja Local: ~10⁶ K, ~0.01 átomos/cm³ (modelo clásico; su temperatura se sigue debatiendo). Gas calentado por ondas de choque de supernovas antiguas.\n\nEl gas de la Burbuja Local está caliente, pero es tan tenue que apenas transfiere calor: temperatura y calor no son lo mismo.\n\nEl hidrógeno molecular (H₂) no es un condensado ni se forma por efecto BEC: se forma sobre la superficie de granos de polvo cósmico, porque la reacción H + H en fase gaseosa es muy poco eficiente.\n\n¿Qué exige un BEC? No basta con ser frío ni con ser denso: la densidad en el espacio de fases n·λ_T³ debe superar 2.612. Los primeros BEC de laboratorio (Rb-87, 1995) aparecieron hacia 170 nK y ~2.5×10¹² átomos/cm³: un gas mucho más tenue que el aire, pero ultrafrío.\n\nEn una nube molecular fría (H₂, 10 K, 10⁴ cm⁻³) resulta n·λ_T³ ≈ 10⁻¹⁸ (estimación): unos 19 órdenes de magnitud por debajo del umbral.",
        eqTitle: "📐 Ecuaciones de este laboratorio",
        eqDeBroglie: "Longitud de onda de De Broglie",
        eqFraction: "Fracción condensada (gas ideal, trampa armónica 2D)",
        eqSpeed: "Velocidades térmicas 2D (Maxwell-Boltzmann)",
        eqSpeedNote: "(el factor 0.5 es un escalado del modelo)",
        eqHarmonic: "Confinamiento armónico",
        eqCriterion: "Criterio de condensación (referencia, no se calcula aquí)",
        eqScope: "La ecuación de Gross-Pitaevskii y los vórtices cuantizados (circulación = n·h/m) no se usan en este laboratorio: están en su repositorio gemelo, gross-pitaevskii-lab.",
        sumData: "📊 Panel de Datos",
        sumTheory: "🔬 Explicaciones",
        txtData: "• Masa Atómica: 1.0 u\n• Temp. Crítica (Tc): 150 K\n• Estado de Agregación:\n  T > Tc -> Gas Térmico Clásico\n  T <= Tc -> Condensado Cuántico\n• Potencial de Confinamiento:\n  Pozo Armónico V(r) = 1/2 k r²\n• Unidades del modelo (no un átomo real):\n  h = 6.626, m = k_B = 1",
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
        sumISM: "🌌 Interstellar Space vs BEC",
        txtISM: "Space is not “very cold” everywhere: the interstellar medium has phases from ~10 K up to ~10⁶ K, and none reaches BEC conditions.\n\n• Cosmic microwave background: 2.7 K\n• Cold molecular clouds: ~10 K, ~10⁴ atoms/cm³ (typical values)\n• Local Interstellar Cloud (where the Sun is): ~7000 K, ~0.3 atoms/cm³\n• Local Bubble: ~10⁶ K, ~0.01 atoms/cm³ (classical model; its temperature is still debated). Gas heated by shock waves from old supernovae.\n\nThe Local Bubble gas is hot, but so tenuous that it barely transfers heat: temperature and heat are not the same thing.\n\nMolecular hydrogen (H₂) is not a condensate and does not form through a BEC effect: it forms on the surface of cosmic dust grains, because gas-phase H + H is very inefficient.\n\nWhat does a BEC require? Being cold or dense is not enough: the phase-space density n·λ_T³ must exceed 2.612. The first laboratory BECs (Rb-87, 1995) appeared near 170 nK and ~2.5×10¹² atoms/cm³: a gas far thinner than air, but ultracold.\n\nIn a cold molecular cloud (H₂, 10 K, 10⁴ cm⁻³), n·λ_T³ ≈ 10⁻¹⁸ (estimate): about 19 orders of magnitude below the threshold.",
        eqTitle: "📐 Equations in this lab",
        eqDeBroglie: "De Broglie wavelength",
        eqFraction: "Condensed fraction (ideal gas, 2D harmonic trap)",
        eqSpeed: "2D thermal speeds (Maxwell-Boltzmann)",
        eqSpeedNote: "(the 0.5 factor is a model scaling)",
        eqHarmonic: "Harmonic confinement",
        eqCriterion: "Condensation criterion (reference, not computed here)",
        eqScope: "The Gross-Pitaevskii equation and quantized vortices (circulation = n·h/m) are not used in this lab: they live in its twin repository, gross-pitaevskii-lab.",
        sumData: "📊 Data Panel",
        sumTheory: "🔬 Explanations",
        txtData: "• Atomic Mass: 1.0 u\n• Critical Temp. (Tc): 150 K\n• Aggregation State:\n  T > Tc -> Classical Thermal Gas\n  T <= Tc -> Quantum Condensate\n• Confinement Potential:\n  Harmonic Well V(r) = 1/2 k r²\n• Model units (not a real atom):\n  h = 6.626, m = k_B = 1",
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
        sumISM: "🌌 Espace interstellaire vs BEC",
        txtISM: "L'espace n'est pas « très froid » partout : le milieu interstellaire présente des phases de ~10 K à ~10⁶ K, et aucune n'atteint les conditions d'un BEC.\n\n• Fond diffus cosmologique : 2.7 K\n• Nuages moléculaires froids : ~10 K, ~10⁴ atomes/cm³ (valeurs typiques)\n• Nuage Interstellaire Local (où se trouve le Soleil) : ~7000 K, ~0.3 atome/cm³\n• Bulle Locale : ~10⁶ K, ~0.01 atome/cm³ (modèle classique ; sa température est encore débattue). Gaz chauffé par les ondes de choc d'anciennes supernovae.\n\nLe gaz de la Bulle Locale est chaud, mais si ténu qu'il transfère à peine de chaleur : température et chaleur ne sont pas la même chose.\n\nL'hydrogène moléculaire (H₂) n'est pas un condensat et ne se forme pas par effet BEC : il se forme à la surface de grains de poussière cosmique, car la réaction H + H en phase gazeuse est très peu efficace.\n\nQue faut-il pour un BEC ? Être froid ou dense ne suffit pas : la densité dans l'espace des phases n·λ_T³ doit dépasser 2.612. Les premiers BEC de laboratoire (Rb-87, 1995) sont apparus vers 170 nK et ~2.5×10¹² atomes/cm³ : un gaz bien plus ténu que l'air, mais ultrafroid.\n\nDans un nuage moléculaire froid (H₂, 10 K, 10⁴ cm⁻³), n·λ_T³ ≈ 10⁻¹⁸ (estimation) : environ 19 ordres de grandeur sous le seuil.",
        eqTitle: "📐 Équations de ce laboratoire",
        eqDeBroglie: "Longueur d'onde de De Broglie",
        eqFraction: "Fraction condensée (gaz parfait, piège harmonique 2D)",
        eqSpeed: "Vitesses thermiques 2D (Maxwell-Boltzmann)",
        eqSpeedNote: "(le facteur 0.5 est une mise à l'échelle du modèle)",
        eqHarmonic: "Confinement harmonique",
        eqCriterion: "Critère de condensation (référence, non calculé ici)",
        eqScope: "L'équation de Gross-Pitaevskii et les tourbillons quantifiés (circulation = n·h/m) ne sont pas utilisés dans ce laboratoire : ils se trouvent dans son dépôt jumeau, gross-pitaevskii-lab.",
        sumData: "📊 Panneau de Données",
        sumTheory: "🔬 Explications",
        txtData: "• Masse Atomique: 1.0 u\n• Temp. Critique (Tc): 150 K\n• État d'Agrégation:\n  T > Tc -> Gaz Thermique Classique\n  T <= Tc -> Condensat Quantique\n• Potentiel de Confinement:\n  Puits Harmonique V(r) = 1/2 k r²\n• Unités du modèle (pas un atome réel) :\n  h = 6.626, m = k_B = 1",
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
    const extraText = {
        sumISM: 'sumISM', txtISM: 'txtISM', lblEq: 'eqTitle', eqNameDb: 'eqDeBroglie',
        eqNameFr: 'eqFraction', eqNameSp: 'eqSpeed', eqNoteSp: 'eqSpeedNote',
        eqNameHm: 'eqHarmonic', eqNameCr: 'eqCriterion', eqScope: 'eqScope'
    };
    Object.keys(extraText).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = strings[extraText[id]];
    });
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
    module.exports = { i18n, QuantumParticle, QUANTUM_H, ATOMIC_MASS, BOLTZMANN_K, TC, condensedFractionPercent, createFixedStepper };
}
