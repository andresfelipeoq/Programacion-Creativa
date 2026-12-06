<div align="center">

# Programación Creativa

**Sitio web interactivo con dos cursos: Programación Creativa I y Programación Creativa II.**

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero

[Programación Creativa I en YouTube](https://youtube.com/playlist?list=PLD3g4mEiBuuU&si=PuqLs4fiIAEVweCF) · [Programación Creativa II en YouTube](https://youtube.com/playlist?list=PLSizDxvUuuqc&si=OAQ7TsUNLMkRoJiH)

</div>

---

## Descripción

Página web dinámica y responsive con dos botones principales, uno por curso. Programación Creativa I usa una paleta azul y Programación Creativa II una paleta verde, ambas sobre fondo blanco. Cada curso muestra sus unidades como botones desplegables con sus temas, y cada tema explica qué es y por qué seguirá siendo importante hacia el futuro.

## Programación Creativa I

| N.º | Unidad |
|---|---|
| 1 | Introducción a la Programación |
| 2 | Fundamentos de Programación |
| 3 | Funciones y Modularidad |
| 4 | Arreglos y Estructuras de Datos Simples |
| 5 | Introducción a la Resolución de Problemas con Programación y proyecto de la asignatura |

## Programación Creativa II

| N.º | Unidad |
|---|---|
| 1 | Repaso de Programación Creativa I y Conceptos Básicos de Objetos |
| 2 | Herencia y Polimorfismo |
| 3 | Encapsulamiento y Modificación de Comportamiento |
| 4 | Programación Creativa Orientada a Objetos |
| 5 | Animaciones y Gráficos Avanzados |
| 6 | Interacción con el Usuario |
| 7 | Colaboración y Proyectos en Equipo |
| 8 | Integración de Multimedia y Sonido |

## Tecnologías utilizadas

Proyecto construido con **HTML5**, **CSS3** y **JavaScript** puro, sin librerías ni frameworks.

### HTML

| Elemento | Uso |
|---|---|
| `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>` | Estructura base del documento |
| `<meta charset>` y `<meta name="viewport">` | Codificación y diseño responsive |
| `<title>`, `<link>`, `<script src>` | Título, hoja de estilos, fuentes y script |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetas semánticas |
| `<h1>`, `<h2>`, `<p>`, `<small>`, `<br>` | Títulos, párrafos y texto auxiliar |
| `<a>`, `<button>`, `<input type="search">` | Enlaces a YouTube, botones y buscador |
| `<canvas>` y `<pre>` | Fondo animado y fragmento de código |
| Atributos `aria-expanded`, `aria-pressed`, `aria-controls`, `aria-label`, `aria-live`, `aria-hidden` | Accesibilidad |
| Atributos `data-*`, `id`, `class`, `target`, `rel` | Datos personalizados, identificación y enlaces |

### CSS

- **Selectores:** de elemento, de clase, de id, de atributo (`[aria-expanded=true]`, `body[data-c="2"]`), descendiente, hijo y `:not()`, y pseudoclases como `:hover`, `:focus-visible` y `:first-child`.
- **Variables personalizadas** en `:root` (`--bg`, `--ink`, `--a`, `--b`, `--d`, `--soft`), redefinidas por curso para cambiar la paleta azul a verde, y usadas con `var()`.
- **Diseño:** Flexbox, CSS Grid (`repeat`, `auto-fill`, `minmax`), `position` (`sticky`, `relative`, `absolute`) y `overflow`.
- **Responsive:** `@media (max-width)` y la función `clamp()` para tamaños de texto.
- **Efectos:** `transition`, `transform`, `linear-gradient`, `box-shadow`, `border-radius` y `grid-template-rows` animado para el despliegue.
- **Accesibilidad:** `@media (prefers-reduced-motion)`.
- **Fuentes:** Google Fonts con tipografías alternativas.

### JavaScript

- **Variables y constantes:** `const` y `let`.
- **Estructuras de datos:** objetos y arreglos anidados en la constante `C`, con los cursos, las unidades y los temas.
- **Funciones:** funciones flecha y funciones declaradas.
- **Cadenas:** plantillas literales (template literals).
- **Arreglos:** `map`, `forEach`, `join`, `includes`, `Array.from`.
- **DOM:** `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `classList.toggle`, `dataset`, `setAttribute`, `innerHTML`, `textContent`, `scrollIntoView`, `getComputedStyle`.
- **Eventos:** `addEventListener` (`click`, `input`, `mousemove`, `resize`) con delegación de eventos.
- **Canvas API:** `getContext("2d")`, `clearRect`, `arc`, `moveTo`, `lineTo`, `fill`, `stroke` y `requestAnimationFrame` para el fondo animado.
- **Otros:** `Math.random`, `Math.hypot`, `matchMedia` y una función `esc` que escapa caracteres especiales antes de insertar texto.

## Estructura

```text
programacion-creativa/
├── index.html     Estructura de la página
├── styles.css     Estilos, variables, temas por curso y diseño responsive
├── script.js      Datos de los cursos y comportamiento
└── README.md      Documentación
```

## Editar el contenido

El texto está en el objeto `C` de `script.js`. Cada tema tiene esta forma:

```js
L("Nombre del tema", "Qué es", "Por qué importa hacia el futuro")
```

---

<div align="center">

*Programar es crear: cada línea de código es un trazo.*

</div>
