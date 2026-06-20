# Actividad 2.1 — To Do List

Aplicación web de lista de tareas interactiva desarrollada con HTML, CSS y JavaScript.

## Funcionalidades

- Escribir una tarea en el campo de texto
- Presionar **Agregar** (o Enter) para añadirla
- Mostrar las tareas dinámicamente en pantalla
- Marcar tareas como completadas
- Eliminar tareas de la lista

## Estructura del proyecto

```
actividad-2.1/
├── index.html    # Estructura HTML
├── styles.css    # Estilos y diseño responsive
├── app.js        # Lógica e interacción con el DOM
└── README.md
```

## Cómo ejecutar

Abre `index.html` en tu navegador web (doble clic o arrastrando el archivo al navegador).

También puedes usar una extensión Live Server en VS Code/Cursor para recargar automáticamente.

## Criterios de evaluación cubiertos

| # | Criterio |
|---|----------|
| 1 | Estructura HTML correcta (`html`, `head`, `body`) |
| 2 | Etiquetas apropiadas (título, input, botón, lista) |
| 3 | Estilos CSS organizados y legibles |
| 4 | Diseño responsive para dispositivos móviles |
| 5 | Agregar tareas mediante JavaScript |
| 6 | Mostrar tareas dinámicamente |
| 7 | Marcar tareas como completadas |
| 8 | Eliminar tareas |
| 9 | Uso de `getElementById`, `createElement`, `addEventListener`, `classList` |
| 10 | Archivos separados (HTML, CSS, JS) |

## Tecnologías DOM utilizadas

- `document.getElementById()` — seleccionar elementos
- `document.createElement()` — crear nodos dinámicamente
- `addEventListener()` — manejar clicks y tecla Enter
- `classList.add()`, `classList.toggle()` — estados visuales
- `appendChild()` / `append()` — insertar tareas en la lista
- `remove()` — eliminar tareas del DOM
