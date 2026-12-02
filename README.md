# bose-einstein-lab ❄️

[![DOI](https://zenodo.org)](https://doi.org)

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

Laboratorio educativo e interactivo diseñado para visualizar la transición de fase cuántica de un gas de bosones hacia un Condensado de Bose-Einstein (BEC) utilizando paquetes de onda de De Broglie, desarrollado con cero dependencias externas (0-deps).

## 🚀 Demostración en Vivo

Puedes experimentar con el laboratorio directamente desde tu navegador aquí:
👉 [https://amurlaniakea.github.io/bose-einstein-lab/](https://amurlaniakea.github.io/bose-einstein-lab/)

## 🔬 Fundamentos Físicos

El simulador modela un sistema de N partículas confinadas en un pozo de potencial armónico. A altas temperaturas, el sistema se comporta clásicamente siguiendo una distribución de velocidades de Maxwell-Boltzmann.

Al disminuir la temperatura (T), las velocidades se reducen y la longitud de onda térmica de De Broglie de cada partícula se expande según la ecuación cuántica fundamental:

\\[\\lambda_{dB} = \\frac{h}{p} = \\frac{h}{m \\cdot v}\\]

Cuando la temperatura desciende por debajo de la temperatura crítica (Tc), las funciones de onda individuales se expanden tanto que comienzan a solaparse masivamente en el centro del pozo, perdiendo su identidad clásica e interfiriendo constructivamente para dar origen a una única onda de densidad macroscópica colectiva.

## 🛠️ Características del Repositorio

- **Cero Dependencias:** Construido exclusivamente con HTML5 Canvas vanilla y JavaScript puro estándar.
- **Infraestructura Triidioma:** Interfaz adaptada dinámicamente en Español, Inglés y Francés (ES/EN/FR).
- **Verificación Rigurosa:** Cobertura de pruebas unitarias integradas ejecutadas de manera nativa mediante Node.js.

## 📦 Flujo de Trabajo Local

Para ejecutar el laboratorio en tu entorno de desarrollo local:

```bash
node --test tests/*.test.js
python3 -m http.server 8000
```

## ✏️ Cómo Citar

Si utilizas este software o material didáctico en tus proyectos o investigaciones académicas, por favor cítalo utilizando el archivo `CITATION.cff` incluido o la siguiente estructura:

```text
Sordo Martínez, P. (2026). bose-einstein-lab (Versión 0.1.0). Repositorio de código abierto. https://github.com/amurlaniakea/bose-einstein-lab
```

## 📄 Licencia

Este proyecto está protegido bajo la licencia **GNU Affero General Public License v3.0 o posterior** (`AGPL-3.0-or-later`). Consulta el archivo [LICENSE](LICENSE) para ver los términos completos de atribución.

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)

---

© 2026 Pedro Sordo Martínez

## 🔬 Naturaleza del Modelo y Perspectivas Futuras

> **Nota de Rigor Científico:** El estado actual del laboratorio funciona como un **juguete didáctico y cinemático riguroso**. Aunque la distribución espectral de momentos de Maxwell-Boltzmann y la fracción condensada teórica del panel de control calculan datos reales basados en la termodinámica estadística, la coreografía de los átomos es una aproximación visual (partículas confinadas en fuerzas armónicas centrales con nubes de De Broglie en expansión cosmética).

Para transformar este entorno de simulación lineal en un laboratorio de física computacional de frontera, el mapa de desarrollo contempla la futura implementación de un motor dinámico interactivo real basado en tres pilares:

1. **Ecuación de Gross-Pitaevskii (Campos Medios):** Resolver en tiempo real mediante diferencias finitas (esquema Crank-Nicolson o Split-Step Fourier) la ecuación de Schrödinger no lineal para el parámetro de orden del condensado:
   \[i\hbar \frac{\partial \psi}{\partial t} = \left( -\frac{\hbar^2}{2m}\nabla^2 + V_{ext}(r) + g|\psi|^2 \right)\psi\]
2. **Vórtices Cuantizados Reales (Superfluidez):** Simular la respuesta del fluido cuántico al ser perturbado por el usuario, rompiendo la densidad macroscópica de forma discreta para albergar remolinos perfectos de circulación cuantizada (\(\oint v \cdot dl = n \cdot h/m\)).
3. **Interferencia Cuántica de Ondas:** Permitir el apagado de la trampa armónica para visualizar la expansión libre del gas y los patrones de interferencia de franjas de densidad resultantes de la colisión de dos condensados.
