# bose-einstein-lab ❄️

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24734682.svg)](https://doi.org/10.5281/zenodo.24734682)

> «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»

> **Repositorio gemelo:** [gross-pitaevskii-lab](https://github.com/amurlaniakea/gross-pitaevskii-lab), simulador dinámico de la ecuación de Gross-Pitaevskii 2D con vórtices cuantizados, expansión libre e interferencia.

Laboratorio educativo e interactivo diseñado para visualizar la transición de fase cuántica de un gas de bosones hacia un Condensado de Bose-Einstein (BEC) utilizando paquetes de onda de De Broglie, desarrollado con cero dependencias externas (0-deps).

## 🚀 Demostración en Vivo

Puedes experimentar con el laboratorio directamente desde tu navegador aquí:
👉 [https://amurlaniakea.github.io/bose-einstein-lab/](https://amurlaniakea.github.io/bose-einstein-lab/)

![Captura del laboratorio: panel de control con temperatura, vista macroscópica clásica y análisis cuántico](docs/captura.png)

## 🔬 Fundamentos Físicos

El simulador modela un sistema de N partículas confinadas en un pozo de potencial armónico. A altas temperaturas, el sistema se comporta clásicamente siguiendo una distribución de velocidades de Maxwell-Boltzmann.

Al disminuir la temperatura (T), las velocidades se reducen y la longitud de onda de De Broglie de cada partícula se expande según la relación fundamental:

$$
\lambda_{dB} = \frac{h}{p} = \frac{h}{m \cdot v}
$$

Cuando la temperatura desciende por debajo de la temperatura crítica (Tc), las funciones de onda individuales se expanden tanto que comienzan a solaparse masivamente en el centro del pozo, perdiendo su identidad clásica: una fracción macroscópica de las partículas pasa a ocupar el mismo estado cuántico fundamental, descrito por una única función de onda colectiva.

## 📐 Ecuaciones

### Las que usa este laboratorio

**Fracción condensada** (gas ideal de bosones en una trampa armónica 2D, para $T < T_c$):

$$
\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^2
$$

**Velocidades térmicas 2D** (el módulo de la velocidad sigue una distribución de Rayleigh; el factor ½ es un escalado del modelo):

$$
f(v) = \frac{v}{\sigma^2}\, e^{-v^2 / 2\sigma^2}, \qquad \sigma = \frac{1}{2}\sqrt{\frac{k_B T}{m}}
$$

**Confinamiento armónico** (con $k = 0.008$ en unidades del modelo):

$$
V(r) = \frac{1}{2} k r^2 \quad \Rightarrow \quad \vec{F} = -k\,\vec{r}
$$

Junto con la relación de De Broglie de la sección anterior, esas son todas las ecuaciones que se calculan. La página las muestra también en recuadros propios, y el panel «Espacio interestelar vs BEC» usa además, solo como referencia, el criterio general de condensación $n\lambda_T^3 \geq 2.612$ con $\lambda_T = h / \sqrt{2\pi m k_B T}$.

### Las que NO usa (están en el repositorio gemelo)

Un simulador dinámico aparte resuelve la **ecuación de Gross-Pitaevskii** y muestra **vórtices cuantizados**: [gross-pitaevskii-lab](https://github.com/amurlaniakea/gross-pitaevskii-lab) ([demo](https://amurlaniakea.github.io/gross-pitaevskii-lab/)), en unidades adimensionales ($\hbar = m = \omega = 1$, donde la circulación es $2\pi n$). Este laboratorio se queda como visualización didáctica y no las incorpora:

$$
i\hbar \frac{\partial \psi}{\partial t} = \left( -\frac{\hbar^2}{2m}\nabla^2 + V_{ext}(r) + g|\psi|^2 \right)\psi
$$

$$
\oint \vec{v} \cdot d\vec{l} = n\,\frac{h}{m}
$$

## 🌌 Espacio interestelar frente a un BEC

La página incluye un panel plegable que contrasta el medio interestelar con un BEC. Ideas principales:

- El espacio no es «muy frío» en todas partes: el medio interestelar tiene fases desde ~10 K hasta ~10⁶ K, y ninguna alcanza condiciones de BEC.
- El gas caliente de la Burbuja Local (~10⁶ K en el modelo clásico, aún debatido) está calentado por ondas de choque de supernovas antiguas. Está caliente, pero es tan tenue (~0.01 átomos/cm³) que apenas transfiere calor.
- El hidrógeno molecular (H₂) no es un condensado: se forma sobre granos de polvo cósmico, porque la formación en fase gaseosa es muy poco eficiente.
- Un BEC no exige simplemente «alta densidad»: exige una densidad en el espacio de fases $n\lambda_T^3$ superior a 2.612. Los primeros BEC de laboratorio eran más tenues que el aire, pero ultrafríos (~170 nK).
- En una nube molecular fría (H₂, 10 K, 10⁴ cm⁻³) la estimación da $n\lambda_T^3 \approx 10^{-18}$, unos 19 órdenes de magnitud por debajo del umbral.

## 🛠️ Características del Repositorio

- **Cero Dependencias:** Construido exclusivamente con HTML5 Canvas vanilla y JavaScript puro estándar.
- **Infraestructura Triidioma:** Interfaz adaptada dinámicamente en Español, Inglés y Francés (ES/EN/FR).
- **Verificación:** Pruebas unitarias ejecutadas de manera nativa mediante Node.js (`node --test`).

## 📦 Ejecutarlo en local

No hace falta instalar nada para usarlo: basta un navegador moderno. Elige la vía que te resulte más cómoda.

**Opción A: descargar un ZIP (sin Git).** En la página del repositorio, pulsa *Code → Download ZIP*, descomprime y abre `index.html` en el navegador.

**Opción B: clonar con Git.**

```bash
git clone https://github.com/amurlaniakea/bose-einstein-lab.git
cd bose-einstein-lab
```

Después abre `index.html` o sírvelo en local (Python 3):

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

**Pruebas** (requieren Node.js 20 o superior):

```bash
node --test tests/*.test.js
```

## 🔬 Naturaleza del Modelo

> **Nota de Rigor Científico:** El estado actual del laboratorio funciona como un **juguete didáctico y cinemático**. La fracción condensada del panel de control se calcula con una fórmula termodinámica real, pero la coreografía de los átomos es una aproximación visual (partículas confinadas en fuerzas armónicas centrales con nubes de De Broglie de aspecto cosmético).

- El sistema es **bidimensional** (el lienzo es un plano) con confinamiento armónico.
- La fracción condensada es $N_0/N = 1 - (T/T_c)^2$, que corresponde a un gas ideal de bosones en una trampa armónica 2D (BEC de N finito).
- Las unidades son **arbitrarias**: $h = 6.626$, $m = k_B = 1$ y $T_c = 150$ son parámetros del modelo, no valores de un átomo real. Las etiquetas «K» y «nm» de la interfaz son unidades del modelo.
- La longitud de onda $\lambda_{dB}$ de cada partícula se fija al muestrear su velocidad térmica cuando cambia la temperatura; no se recalcula mientras la partícula oscila en el pozo.

## 📚 Referencias

- M. H. Anderson, J. R. Ensher, M. R. Matthews, C. E. Wieman y E. A. Cornell, «Observation of Bose-Einstein Condensation in a Dilute Atomic Vapor», *Science* **269**, 198 (1995). https://doi.org/10.1126/science.269.5221.198
- V. Wakelam et al., «H₂ formation on interstellar dust grains: the viewpoints of theory, experiments, models and observations», *Molecular Astrophysics* (2017). arXiv:1711.10568
- OpenStax, *Astronomy*, cap. 20, «Between the Stars: Gas and Dust in Space» (Burbuja Local y Nube Interestelar Local).
- V. Bagnato y D. Kleppner, «Bose-Einstein condensation in low-dimensional traps», *Phys. Rev. A* **44**, 7439 (1991) (BEC de un gas ideal en trampas de una y dos dimensiones). https://doi.org/10.1103/PhysRevA.44.7439

## ✏️ Cómo Citar

Si utilizas este software o material didáctico en tus proyectos o investigaciones académicas, por favor cítalo utilizando el archivo `CITATION.cff` incluido o la siguiente estructura:

```text
Sordo Martínez, P. (2026). bose-einstein-lab (Versión 0.1.0). Repositorio de código abierto. https://doi.org/10.5281/zenodo.24734682
```

## 📄 Licencia

Este proyecto está protegido bajo la licencia **GNU Affero General Public License v3.0 o posterior** (`AGPL-3.0-or-later`). Consulta el archivo [LICENSE](LICENSE) para ver los términos completos de atribución.

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)

---

© 2026 Pedro Sordo Martínez
