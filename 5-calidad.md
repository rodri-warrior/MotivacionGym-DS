# Control de calidad

## Checklist para publicar

1. **Una sola marca**: letra, color y recurso son todos de Gym o todos de Pilates. Si hablan las dos, bloques iguales.
2. **Datos reales**: no queda ningún `[PLACEHOLDER]`; horarios, fechas y precios revisados por alguien más.
3. **Lectura en teléfono**: en el Estudio, *Tamaño teléfono*. ¿Se entiende el título en 2 segundos? ¿Se lee el cuerpo sin hacer zoom?
4. **Jerarquía**: un título, un acento (máx. 2 palabras), un CTA.
5. **Contraste**: solo combinaciones aprobadas; nada de amarillo sobre blanco ni texto directo sobre foto.
6. **Ortografía**: tildes, ¿¡ de apertura, voseo consistente (vení, no *venga* ni *ven*).
7. **Tono**: invita, no culpa; sin promesas de resultados físicos ni consejos médicos.
8. **Sin desbordes**: ninguna marca rosa; nada tocando los bordes ni las zonas de interfaz (historias).
9. **Foto**: real, con permiso de quienes aparecen, bien encuadrada; logo en zona calma o placa.
10. **Formato correcto**: 1080 × 1350 / 1080 × 1080 / 1080 × 1920, PNG sRGB, nombre `MG_Plantilla_…` o `MP_Plantilla_…`.
11. **Pie**: Instagram correcto y #siempremotivados discreto, solo en Gym. Testimonios: reales y autorizados.

## Revisión hecha sobre la versión 2

`npm run probar`, en Chromium:

- Las 12 familias en los 3 formatos y las 9 líneas, con y sin foto, variantes y slides, con los textos iniciales: sin desbordes.
- Los logos y recursos coinciden con las huellas del paquete de marca.
- Los colores del motor coinciden con los tokens. No hay colores ajenos a la paleta.
- Los contrastes publicados en *Color* se recalculan y coinciden.
- Los archivos que citan las tarjetas, las plantillas y las guías existen.
- El Estudio exporta a tamaño real en las dos marcas.

**No se probó:** con personas, en teléfonos reales, en Safari ni en papel.
