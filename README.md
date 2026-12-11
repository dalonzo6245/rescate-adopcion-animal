# UI Kit — Sistema de Control de Rescates y Adopciones Animales

Biblioteca de componentes visuales reutilizables desarrollada en CSS3 puro, creada como base gráfica oficial del sistema de gestión de rescates y adopciones animales.

## Archivos del Proyecto
- `index.html`: Página de demostración con todos los componentes activos.
- `style.css`: Hoja de estilos del Design System (`:root`, modelo de cajas y clases de componentes).
- `README.md`: Guía básica de uso e integración.

## Variables CSS (`:root`)
Las variables corporativas permiten mantener uniformidad y modificar el tema desde un único punto:
- `--color-primary`: `#1b6b50` (Identidad y acciones principales)
- `--color-secondary`: `#2b547e` (Acciones secundarias)
- `--color-success`: `#198754` (Éxito / Urgencia baja)
- `--color-warning`: `#b45309` (Advertencia / Urgencia media)
- `--color-danger`: `#c82333` (Error / Peligro / Urgencia alta)

## Uso de Componentes

### Botones
Aplicar la clase base `.btn` más la variante deseada:
```html
<button class="btn btn-primary">Guardar</button>
<button class="btn btn-secondary">Ver más</button>
<button class="btn btn-danger">Eliminar</button>