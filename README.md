# Simulador PMBSO 2027-2029

Simulador educativo interactivo sobre las tres fases de la Programación Multianual de Bienes, Servicios y Obras (PMBSO), conforme a la Directiva N.° 0007-2025-EF/54.01.

## Archivos

- `index.html`: estructura principal del simulador.
- `styles.css`: estilos visuales, diseño responsivo y estados de retroalimentación.
- `data.js`: datos del caso, necesidades, respuestas esperadas, reglas y preguntas.
- `app.js`: renderizado, validación, puntaje, persistencia y descarga de resultados.

## Cómo ejecutar

1. Abre la carpeta del proyecto.
2. Haz doble clic en `index.html`.
3. El simulador se ejecutará localmente en el navegador, sin dependencias externas.

También puedes servir la carpeta con cualquier servidor local simple si lo prefieres.

## Funcionalidades incluidas

- Pantalla inicial, caso base, tres fases y pantalla final.
- Barra de progreso por fases.
- Panel de ayuda normativa.
- Retroalimentación inmediata por decisión.
- Puntaje total sobre 100.
- Cálculos automáticos de APM, PIA, total de necesidades y CMN final.
- Guardado automático de avance con `localStorage`.
- Reinicio de simulación.
- Descarga de resultados en formato JSON o TXT.
