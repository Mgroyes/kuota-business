# Kuota Business

Propuesta de **MVP inicial** para **Kuota**, una fintech colombiana. Explora cómo una empresa podría solicitar crédito de forma digital, con su equipo y con el acompañamiento de un asesor.

**Ver la propuesta:** https://kuota-business.vercel.app

> [!IMPORTANT]
> **Esto es una propuesta, no un producto en funcionamiento.** Es un prototipo navegable de UX/UI para mostrar y validar la experiencia. No otorga créditos ni procesa solicitudes. Las empresas, personas, montos, tasas y ofertas que aparecen son ficticios. No ingreses datos reales.

## Qué problema aborda

Pedir financiación empresarial suele involucrar información legal, tributaria y contable, y a varias personas. La propuesta reúne todo en un solo lugar para que se sepa:

- qué documentos hacen falta y por qué se rechazó alguno;
- quién debe entregar cada uno;
- en qué etapa está la solicitud y qué sigue.

## Qué incluye

1. **Landing page:** presenta el servicio, las etapas, los requisitos, el acompañamiento y las preguntas frecuentes.
2. **Prototipo de la plataforma:** permite recorrer la solicitud desde tres roles.

| Rol | Personaje | Qué puede ver | Cómo ingresa |
| --- | --- | --- | --- |
| Representante legal | Andrés | Toda la solicitud, hasta la oferta | Código enviado al correo |
| Contadora | Laura | Sus documentos, la ayuda y sus notificaciones | Invitación y código |
| Asesor de Kuota | Daniel | Las solicitudes de sus clientes y los casos abiertos | Cuenta corporativa |

### Recorrido de la solicitud

1. **Inicio del trámite:** cuatro preguntas sobre la empresa.
2. **Datos de la empresa:** razón social, NIT y representante legal.
3. **Necesidad de financiación:** monto, destino y plazo.
4. **Participantes:** invitación al contador, socios o delegados.
5. **Documentos:** estado y responsable de cada archivo.
6. **Seguimiento:** etapa actual, pendientes e historial.
7. **Resultado:** aprobada, información adicional o no aprobada.
8. **Oferta:** cuota según el plazo, condiciones y aceptación.

El chat con el asesor y las notificaciones acompañan todo el proceso.

## Cómo probarlo

- **Usuario nuevo:** pulsa **Solicitar financiación**. Las secciones se desbloquean a medida que avanzas.
- **Solicitud en curso:** pulsa **Ingresar** y escribe cualquier correo con formato válido.
- **Contadora:** ingresa con `laura@firma.co`.
- **Asesor:** ingresa con un correo `@kuota.co` para ir al acceso corporativo simulado.

El código de verificación de la demo es siempre `123456`. Dentro del prototipo también puedes cambiar de rol desde la barra superior.

## Alcance actual

| Funciona en el prototipo | Está simulado o pendiente |
| --- | --- |
| Navegación entre pantallas y roles | Cuentas, sesiones y permisos reales |
| Bloqueo progresivo para usuarios nuevos | Guardado de datos: al recargar se pierde lo ingresado |
| Validación del correo y del código de la demo | Envío de correos, códigos e invitaciones |
| Cambio de estado de los documentos | Carga de archivos: no se selecciona ni se envía ninguno |
| Cálculo de la cuota según el plazo | Evaluación de crédito; el monto y la tasa de la oferta son fijos |
| Conversaciones con respuestas de ejemplo | Chat con personas reales |
| Aceptación de la oferta en pantalla | Contrato, pagaré, firma digital y desembolso |

Los enlaces de términos, privacidad y tratamiento de datos todavía no tienen contenido.

### Para convertirlo en un MVP operativo

Haría falta, como mínimo:

- [ ] Backend y base de datos
- [ ] Autenticación y permisos validados en el servidor
- [ ] Almacenamiento seguro de documentos
- [ ] Envío real de correos y notificaciones
- [ ] Reglas de elegibilidad y evaluación definidas por Kuota
- [ ] Integración de firma digital y desembolso
- [ ] Revisión legal y regulatoria en Colombia, incluida la protección de datos personales
- [ ] Pruebas con usuarios y pruebas automatizadas

## Tecnologías

HTML, CSS y JavaScript, sin frameworks, dependencias ni proceso de compilación. La fuente es Plus Jakarta Sans, de Google Fonts. El diseño se adapta a escritorio, tableta y móvil, y sigue el tema claro u oscuro del sistema.

```text
├── index.html   # Landing, pantallas del prototipo y ventana de ingreso
├── styles.css   # Colores, componentes y adaptación a pantallas
└── script.js    # Navegación, roles, accesos simulados y cálculo de la oferta
```

## Ejecutarlo en local

```bash
git clone https://github.com/Mgroyes/kuota-business.git
cd kuota-business
```

Abre `index.html` en el navegador. Si prefieres un servidor local y tienes Python 3:

```bash
python3 -m http.server 8000
```

Luego visita http://localhost:8000.

## Despliegue

Es un sitio estático alojado en [Vercel](https://vercel.com). No necesita comando de compilación ni variables de entorno: se publica la raíz del repositorio.

## Autor

Propuesta de [Mgroyes](https://github.com/Mgroyes).
