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
