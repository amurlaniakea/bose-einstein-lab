/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/

const QUANTUM_H = 6.626;
const ATOMIC_MASS = 1.0;

class QuantumParticle {
    constructor(w, h) {
        this.x = w / 2 + (Math.random() - 0.5) * 100;
        this.y = h / 2 + (Math.random() - 0.5) * 100;
        this.vx = 0;
        this.vy = 0;
        this.lambda = 0;
    }

    updateVelocity(T) {
        const speedScale = Math.sqrt(T) * 0.15;
        const angle = Math.random() * Math.PI * 2;
        const r = Math.sqrt(-2 * Math.log(Math.random() || 1)) * speedScale;
        this.vx = Math.cos(angle) * r;
        this.vy = Math.sin(angle) * r;
        
        const v = Math.sqrt(this.vx * this.vx + this.vy * this.vy) || 0.01;
        this.lambda = QUANTUM_H / (ATOMIC_MASS * v);
    }

    move(w, h) {
        this.x += this.vx;
        this.y += this.vy;
        const k = 0.005; 
        this.vx -= k * (this.x - w / 2);
        this.vy -= k * (this.y - h / 2);
    }
}

class BoseEinsteinSimulation {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.particles = [];
        this.numParticles = 120;
        this.temperature = 300;
        this.init();
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.numParticles; i++) {
            const p = new QuantumParticle(this.width, this.height);
            p.updateVelocity(this.temperature);
            this.particles.push(p);
        }
    }

    setTemperature(T) {
        this.temperature = T;
        this.particles.forEach(p => p.updateVelocity(T));
    }

    step() {
        this.ctx.fillStyle = 'rgba(2, 6, 23, 0.3)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        let totalLambda = 0;
        let condensedCount = 0;

        this.particles.forEach(p => {
            p.move(this.width, this.height);
            totalLambda += p.lambda;

            let radius = p.lambda * 1.5;
            if (this.temperature < 40) {
                radius *= 2.5; 
            }

            if (radius > 45) {
                condensedCount++;
            }

            const grad = this.ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, radius);
            if (this.temperature < 50) {
                grad.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
                grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.15)');
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            } else {
                grad.addColorStop(0, 'rgba(34, 197, 94, 0.5)');
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            }

            this.ctx.fillStyle = grad;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.fillStyle = '#22c55e';
            this.ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        });

        const avgLambda = totalLambda / this.numParticles;
        const condensedFraction = Math.min(100, Math.floor((condensedCount / this.numParticles) * 100));

        const lblLambda = document.getElementById('statLambda');
        const lblFraction = document.getElementById('statFraction');
        if (lblLambda) lblLambda.textContent = avgLambda.toFixed(2);
        if (lblFraction) lblFraction.textContent = condensedFraction;
    }
}

if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        const sim = new BoseEinsteinSimulation('simCanvas');
        const slider = document.getElementById('tempSlider');
        const val = document.getElementById('tempVal');

        if (slider && val) {
            slider.addEventListener('input', (e) => {
                const T = parseInt(e.target.value, 10);
                val.textContent = T;
                sim.setTemperature(T);
            });
        }

        function frame() {
            if (sim) sim.step();
            requestAnimationFrame(frame);
        }
        frame();
    });
} else {
    module.exports = { QuantumParticle, QUANTUM_H, ATOMIC_MASS };
}
