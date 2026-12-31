# 09. Identidad corporativa

Doce tipos de pieza por marca. Se editan en el navegador (`templates/corporate/*.html`: tocar un texto y guardar como PDF). Membrete, documento, presupuesto y comunicación interna tienen además versión Word en `templates/corporate/word/`. PDF en `exports/pdf/`.

| Pieza | Finalidad | Jerarquía | Formato | Márgenes | Logo | Datos variables | Salida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tarjeta | Dejar un contacto | Nombre, función, contacto | 85 × 55 mm, 3 mm de sangrado | 5 mm o más | Isotipo al frente y al dorso | Nombre, función, contacto | Impresa |
| Hoja membretada | Cartas y constancias | Texto | A4 | 18 mm o más | Arriba a la izquierda | Fecha, destinatario, texto | Impresa y PDF |
| Documento institucional | Informes y propuestas | Título, objetivo, cuerpo | A4, tapa e interior | 18 mm o más | Tapa y cabecera | Título, área, contenido | PDF |
| Presentación comercial | Presentar el servicio | Título, tres ideas, contacto | 1920 × 1080, 4 láminas | 110 px | Primera y última | Actividades, contacto | Pantalla y PDF |
| Presupuesto | Cotizar | Total, conceptos, condiciones | A4 | 18 mm o más | Cabecera | Número, fechas, conceptos, importes | PDF y Word |
| Credencial de profesor | Identificar al equipo | Foto, nombre, actividad | 54 × 86 mm, sangrado | 4 mm | Arriba | Foto con permiso, nombre | PVC |
| Carnet de alumno | Pertenencia e ingreso | Isotipo; al dorso, nombre y número | 86 × 54 mm, sangrado | 4 mm | Frente | Nombre, número, QR | PVC |
| Ficha de bienvenida | Conocer a quien llega | Seis preguntas | A5 | 11 mm o más | Cabecera | Respuestas | Impresa |
| Tarjeta de clase | Invitar | Invitación, persona, condiciones | 150 × 70 mm, sangrado | 8 mm | Arriba | Nombres, condiciones | Impresa y digital |
| Planilla de horarios | Consultar el día | Día, horario | A4 | 18 mm | Arriba | Horarios, vigencia | Impresa y digital |
| Firma de correo | Cerrar un mail | Nombre, función, contacto | 640 × 190 px | 24 px | Isotipo a la izquierda | Datos | Digital |
| Comunicación interna | Avisar un cambio | Qué cambia, qué hacer, quién responde | A4 | 18 mm o más | Cabecera | Todo el texto | Impresa, PDF y Word |

**Tipografía y color:** los de cada sistema. En papel de lectura el fondo es blanco y el color queda en la cabecera.

**Ficha de bienvenida:** no pide diagnósticos. Los datos de salud son sensibles y tienen protección especial: se conversan en persona hasta definir con un abogado cómo guardarlos.

## Limitaciones

- No hay archivos de Illustrator ni InDesign: las fuentes son HTML con SVG vectorial y el PDF sale vectorial.
- Los PDF están en RGB.
- Los correos no cargan tipografías propias: en la firma, el texto usa Arial si se pega en un cliente de mail. La imagen de referencia está en `preview/papeleria/`.
- Faltan todos los datos entre corchetes. No se completó ninguno.
