# PROMPT MAESTRO · Configurar páginas, políticas y producto «Próximamente» de EHORA

> Pásale TODO este documento a la IA conectada a la tienda Shopify de EHORA.
> Empieza en la línea «COMIENZA EL PROMPT» y llega hasta el final.

---

## COMIENZA EL PROMPT

Eres la persona que configura el contenido de la tienda Shopify de **EHORA** (`www.ehorabrand.com`, accesorios de pádel y tenis, tienda en España). Tienes acceso a la tienda mediante tus herramientas de Shopify. Trabajas en **español de España**, tuteando.

El tema de la tienda ya está preparado y **no debes tocarlo**. Él se encarga solo de:
- El menú de arriba (Colección · Nosotros · Preguntas · Contacto): cada enlace aparece cuando existe la página con el identificador (handle) correcto.
- Los enlaces del pie de página: aparecen cuando existe la página o la política.
- Mostrar «Próximamente» en cualquier producto que tenga la etiqueta `proximamente`.

Tu trabajo es crear el contenido que el tema espera. Hazlo en este orden y no te saltes ningún paso.

### REGLAS (léelas antes de empezar)

1. **No inventes nada.** Ningún plazo, precio, dato de empresa, historia de marca, reseña ni cifra. Todo lo que aparezca como `[[CAMPO]]` en los textos es un dato que **solo puede darte la persona dueña de la tienda**.
2. **Primero pregunta, después publica.** Cuando termines el PASO 1, haz TODAS las preguntas de golpe, en un solo mensaje, y espera las respuestas. No publiques nada hasta tenerlas.
3. **Nada de `[[` en producción.** Antes de publicar cualquier texto, sustituye todos los `[[CAMPO]]` por la respuesta real. Si falta algún dato obligatorio, no publiques ese texto y dilo.
4. **Los bloques OPCIONALES** (entre `<!--OPCIONAL:X-->` y `<!--/OPCIONAL-->`) solo se publican si la persona confirma el dato. Si no, bórralos enteros, incluidos los comentarios.
5. **Publicar, no solo borrador.** Cuando tengas los datos, publica las páginas (`published: true`).
6. **No toques** precios, inventario, pedidos, clientes, descuentos, el tema ni los demás productos.
7. Antes de **sobrescribir** una política o página que ya tenga contenido, léela, enséñale a la persona un resumen de lo que hay y pide confirmación.
8. Los textos legales están basados en la normativa española de consumo y protección de datos. Al terminar, recomienda a la persona que los revise un gestor o abogado.
9. Escribe cada valor que te den como frase corta y correcta, con mayúscula inicial y **sin punto final**: los textos ya añaden el punto. Si el valor lleva cifras o fechas, copia exactamente lo que diga la persona.
10. Si una herramienta no te permite hacer algo (por ejemplo, editar políticas), no lo des por hecho: dile a la persona los pasos manuales exactos en el administrador de Shopify (Configuración › Políticas, o Contenido › Páginas).

### PASO 1 · Revisa el estado actual (solo lectura)

- Lista las páginas existentes con sus handles. Debería existir `contact` (plantilla `page.contact`). Probablemente no existen `nosotros`, `preguntas-frecuentes`, `envios-y-devoluciones`, `aviso-legal`, `politica-de-cookies`.
- Lee las políticas actuales (privacidad, reembolso, envío, condiciones del servicio, condiciones de venta, aviso legal) y anota cuáles tienen contenido.
- Localiza el producto con handle `presurizador-manual-ehora`.
- Comprueba que existe un producto llamado «Protección de envío» (3,99 €). No lo toques. Solo anótalo.

### PASO 2 · Haz las preguntas (un solo mensaje)

Pregunta a la persona:

**Datos de la empresa (obligatorios, para el aviso legal, la privacidad y las condiciones):**
1. Nombre o razón social del titular de la tienda → `[[RAZON_SOCIAL]]`
2. NIF / CIF → `[[NIF]]`
3. Domicilio completo → `[[DOMICILIO]]`
4. Email de contacto y atención al cliente → `[[EMAIL]]`
5. ¿Qué herramienta usáis para enviar emails y newsletter (por ejemplo, Klaviyo o Shopify Email)? → `[[HERRAMIENTA_EMAIL]]`

**Envíos (obligatorios):**
6. Países a los que enviáis → `[[PAISES]]`
7. Plazo de entrega **total**, desde la compra hasta que llega al cliente. Pide un plazo honesto, con margen: si el proveedor tarda, hay que decirlo → `[[PLAZO_ENTREGA]]`
8. Coste del envío (y si hay envío gratis a partir de cierto importe) → `[[COSTE_ENVIO]]`. Si hay envío gratis, `[[ENVIO_GRATIS_DESDE]]`.
9. Transportista (si se puede decir) → `[[TRANSPORTISTA]]`

**Devoluciones (obligatorio):**
10. Dirección a la que el cliente envía las devoluciones → `[[DIRECCION_DEVOLUCIONES]]`

**Opcionales (si no los tienen o no quieren decirlo, se omiten esos bloques):**
11. Historia de la marca: quién está detrás, cuándo y por qué nació → `[[HISTORIA]]` (bloque `HISTORIA`)
12. Instrucciones de lavado del paletero (temperatura, secado…) → `[[LAVADO]]` (bloque `LAVADO`)
13. ¿Los pedidos llevan número de seguimiento y se envía por email? (sí/no) → bloque `SEGUIMIENTO`
14. ¿Se puede cambiar la dirección o cancelar un pedido antes de que salga? ¿Hasta cuándo? → `[[CANCELAR]]` (bloque `CANCELAR`)
15. ¿Hay opción de regalo (embalaje, nota)? → `[[REGALO]]` (bloque `REGALO`)
16. ¿Qué es exactamente la «Protección de envío» de 3,99 €? ¿Qué cubre? → `[[PROTECCION]]` (bloque `PROTECCION`)
17. Instagram o teléfono de contacto → `[[INSTAGRAM]]`, `[[TELEFONO]]` (bloque `CONTACTO_EXTRA`)
18. ¿Asumís vosotros el coste de la devolución? Por defecto lo paga el cliente. Si lo asumís, escribe → `[[DEVOLUCION_GRATIS]]` = «La devolución es gratuita» (bloque `DEVOLUCION_GRATIS`) y quita la frase por defecto sobre costes.

**Cookies (obligatorio comprobarlo):**
19. Comprueba en la tienda si hay un banner de cookies activo (Configuración › Privacidad del cliente). Si no lo hay, no publiques la página de cookies todavía y avisa a la persona de que debe activarlo, porque ese texto promete que puede cambiar su elección.

Además, avísale de esto, una sola vez y sin dramatizar: en la barra rotatoria de arriba de la web aparece «4,8/5 en valoraciones». Si no hay reseñas reales que lo respalden, debe quitarse (en la UE una valoración que no se puede demostrar es práctica comercial desleal). La barra se edita desde el editor del tema; tú no la toques.

### PASO 3 · Producto «Próximamente»

- Añade la etiqueta `proximamente` al producto `presurizador-manual-ehora`. Conserva el resto de etiquetas que ya tenga.
- No lo borres, no lo despubliques y no cambies su precio.
- Verifica en `https://www.ehorabrand.com/products/presurizador-manual-ehora` que, en lugar del botón de compra, aparece «Próximamente».

### PASO 4 · Páginas

Crea o actualiza estas páginas con **exactamente** estos handles (el tema depende de ellos). El contenido (`body`) va en HTML tal cual, sin envolverlo en otras etiquetas. Los títulos van aparte (no los repitas dentro del cuerpo).

| Título de la página | Handle | Acción |
|---|---|---|
| Sobre EHORA | `nosotros` | Crear |
| Preguntas frecuentes | `preguntas-frecuentes` | Crear |
| Envíos y devoluciones | `envios-y-devoluciones` | Crear |
| Contacto | `contact` | **Actualizar** la que ya existe (no crees otra) |
| Aviso legal | `aviso-legal` | Crear |
| Política de cookies | `politica-de-cookies` | Crear |

Los cuerpos están más abajo, en la sección **TEXTOS**.

### PASO 5 · Políticas de la tienda

En Configuración › Políticas (o con la herramienta de políticas si la tienes), asigna:

| Política | Texto |
|---|---|
| Política de envío | **POLÍTICA DE ENVÍO** |
| Política de reembolso | **POLÍTICA DE DEVOLUCIONES** |
| Condiciones de venta | **CONDICIONES DE VENTA** |
| Política de privacidad | **POLÍTICA DE PRIVACIDAD** (sobrescribe la actual solo con confirmación, regla 7) |

Si la tienda tiene un campo de «Aviso legal» en políticas, usa ahí el texto de la página **Aviso legal**.

### PASO 6 · Verificación

Abre cada URL pública y comprueba (código 200, contenido visible, sin `[[` ni texto de relleno):

- `https://www.ehorabrand.com/pages/nosotros`
- `https://www.ehorabrand.com/pages/preguntas-frecuentes`
- `https://www.ehorabrand.com/pages/envios-y-devoluciones`
- `https://www.ehorabrand.com/pages/contact`
- `https://www.ehorabrand.com/pages/aviso-legal`
- `https://www.ehorabrand.com/pages/politica-de-cookies`
- `https://www.ehorabrand.com/policies/shipping-policy`
- `https://www.ehorabrand.com/policies/refund-policy`
- `https://www.ehorabrand.com/policies/privacy-policy`
- `https://www.ehorabrand.com/policies/terms-of-service` (o la que corresponda a condiciones de venta)
- Portada y catálogo: el menú de arriba debe mostrar **Colección · Nosotros · Preguntas · Contacto**.
- `https://www.ehorabrand.com/products/presurizador-manual-ehora`: «Próximamente».

### PASO 7 · Informe final

Responde a la persona con una lista corta: qué has creado, qué datos te dio, qué bloques opcionales quedaron fuera, qué no pudiste hacer y los pasos manuales que le quedan. Recuérdale tres cosas: lo de las valoraciones, que un gestor o abogado revise los textos legales, y que cuando el presurizador manual salga a la venta hay que quitar la etiqueta `proximamente` y cambiar «que llegará pronto» en *Sobre EHORA* y la pregunta «¿Cuándo estará disponible…?» en *Preguntas frecuentes*.

---

## TEXTOS

> Convención: `[[CAMPO]]` = dato que falta. `<!--OPCIONAL:X-->…<!--/OPCIONAL-->` = bloque que solo se publica si hay dato.

### PÁGINA · Sobre EHORA · handle `nosotros`

```html
<p>EHORA son accesorios de pádel y tenis con una idea sencilla: que lo que llevas a la pista tenga su sitio y se cuide.</p>
<p>Hoy hay tres piezas. Pocas, a propósito.</p>

<h2>El paletero</h2>
<p>Acolchado, con dos asas y un bolsillo frontal con forma de pala. Caben 2 palas de pádel o pickleball, o 2 raquetas de tenis, y todavía queda sitio para el portátil. Se lleva a mano, al hombro o como mochila. Y se puede lavar.</p>
<p>Lo hay en negro, blanco, azul marino y blanco con ribete azul.</p>

<h2>Los presurizadores</h2>
<p>Una pelota abierta pierde presión con el tiempo, aunque no se juegue con ella. Un presurizador la guarda a presión para conservarla en mejores condiciones durante más tiempo. Los dos admiten 3 pelotas, un bote completo.</p>
<p>El <strong>automático</strong> tiene pantalla digital (en BAR), controles táctiles y batería recargable por USB-C. El <strong>manual</strong>, que llegará pronto, funciona sin batería ni cables y muestra la presión en PSI.</p>

<!--OPCIONAL:HISTORIA-->
<h2>Quién está detrás</h2>
<p>[[HISTORIA]]</p>
<!--/OPCIONAL-->

<h2>Escríbenos</h2>
<p>Si tienes una duda antes de comprar o un problema después, escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>. También puedes usar el <a href="/pages/contact">formulario de contacto</a>.</p>
```

### PÁGINA · Preguntas frecuentes · handle `preguntas-frecuentes`

```html
<p>Lo que más nos preguntan, en un sitio. Si no encuentras tu duda, escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>.</p>

<h2>El paletero</h2>
<details open><summary>¿Cuántas palas o raquetas caben?</summary><p>Caben 2 palas de pádel o pickleball, o 2 raquetas de tenis.</p></details>
<details><summary>¿Cabe el portátil?</summary><p>Sí. Por dentro lleva una funda acolchada para portátil con cierre de tira.</p></details>
<details><summary>¿Qué bolsillos tiene?</summary><p>Un bolsillo frontal con forma de pala y cremallera, y bolsillos laterales para la botella, las llaves o lo que necesites a mano. Por dentro hay un soporte para botella, ranuras para el móvil, un bolsillo con cremallera en la pared del fondo, otro bolsillo con cremallera en el lateral y un mosquetón para las llaves.</p></details>
<details><summary>¿Cómo se lleva?</summary><p>Tiene dos asas, y también se lleva al hombro o como mochila.</p></details>
<details><summary>¿Se puede lavar?</summary><p>Sí, es fácil de limpiar y lavable: las manchas se quitan sin complicaciones.<!--OPCIONAL:LAVADO--> [[LAVADO]].<!--/OPCIONAL--></p></details>
<details><summary>¿Tiene compartimento térmico?</summary><p>Sí, para mantener a buena temperatura lo que llevas dentro.</p></details>
<details><summary>¿En qué colores está?</summary><p>En negro, blanco, azul marino y blanco con ribete azul. En la ficha del producto puedes ver las fotos de cada color y mirarlo en 3D.</p></details>

<h2>Los presurizadores</h2>
<details><summary>¿Para qué sirve un presurizador?</summary><p>Una pelota abierta pierde presión con el tiempo, aunque no se juegue con ella. El presurizador la guarda a presión para conservarla en mejores condiciones durante más tiempo.</p></details>
<details><summary>¿Cuántas pelotas caben?</summary><p>Tres, un bote completo de una vez. Es igual en el manual y en el automático.</p></details>
<details><summary>¿Qué diferencia hay entre el manual y el automático?</summary><p>El automático tiene pantalla digital que muestra la presión en BAR, controles táctiles (encendido, más, menos y modo) y batería recargable por USB-C con indicador de carga. El manual funciona sin batería ni cables y tiene una escala graduada en PSI.</p></details>
<details><summary>¿Cuándo estará disponible el presurizador manual?</summary><p>Todavía no tenemos fecha. Escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a> y te avisamos cuando esté.</p></details>

<h2>Pedidos y envíos</h2>
<details><summary>¿Cuánto tarda mi pedido?</summary><p>[[PLAZO_ENTREGA]]. Todos los detalles están en <a href="/pages/envios-y-devoluciones">Envíos y devoluciones</a>.</p></details>
<details><summary>¿Cuánto cuesta el envío?</summary><p>[[COSTE_ENVIO]].</p></details>
<details><summary>¿Enviáis fuera de España?</summary><p>Enviamos a: [[PAISES]].</p></details>
<!--OPCIONAL:SEGUIMIENTO-->
<details><summary>¿Puedo seguir mi pedido?</summary><p>Sí. Cuando sale tu pedido te enviamos un email con el número y el enlace de seguimiento.</p></details>
<!--/OPCIONAL-->
<!--OPCIONAL:CANCELAR-->
<details><summary>¿Puedo cambiar la dirección o cancelar un pedido?</summary><p>[[CANCELAR]].</p></details>
<!--/OPCIONAL-->
<!--OPCIONAL:REGALO-->
<details><summary>¿Tenéis opción de regalo?</summary><p>[[REGALO]].</p></details>
<!--/OPCIONAL-->
<!--OPCIONAL:PROTECCION-->
<details><summary>¿Qué es la protección de envío?</summary><p>[[PROTECCION]].</p></details>
<!--/OPCIONAL-->

<h2>Devoluciones</h2>
<details><summary>¿Puedo devolver mi pedido?</summary><p>Sí. Tienes 14 días naturales desde que recibes el pedido para desistir de la compra, sin tener que dar ninguna razón. Cómo hacerlo, en <a href="/pages/envios-y-devoluciones">Envíos y devoluciones</a>.</p></details>
<details><summary>¿Cuándo me devuelven el dinero?</summary><p>En un máximo de 14 días naturales desde que nos comunicas que desistes. Podemos esperar a recibir el producto, o a que nos demuestres que lo has enviado, antes de hacer el reembolso. Se devuelve por el mismo medio de pago que usaste.</p></details>
<details><summary>¿Y si me llega con algún defecto?</summary><p>Escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a> con tu número de pedido y una foto. La ley te da 3 años de garantía desde la entrega en productos nuevos, y lo resolvemos sin coste para ti.</p></details>
```

### PÁGINA · Envíos y devoluciones · handle `envios-y-devoluciones`

```html
<h2>Envíos</h2>
<ul>
  <li><strong>Dónde enviamos:</strong> [[PAISES]].</li>
  <li><strong>Plazo de entrega:</strong> [[PLAZO_ENTREGA]].</li>
  <li><strong>Coste del envío:</strong> [[COSTE_ENVIO]].</li>
  <!--OPCIONAL:ENVIO_GRATIS--><li><strong>Envío gratis:</strong> a partir de [[ENVIO_GRATIS_DESDE]].</li><!--/OPCIONAL-->
  <!--OPCIONAL:TRANSPORTISTA--><li><strong>Transportista:</strong> [[TRANSPORTISTA]].</li><!--/OPCIONAL-->
</ul>
<p>Si tu pedido tarda más de lo previsto, o llega dañado, escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a> con tu número de pedido (y una foto si hay daños). Lo revisamos y te damos una solución.</p>
<p>Revisa la dirección antes de pagar: un dato incorrecto puede retrasar la entrega.</p>

<h2>Devoluciones</h2>
<p>Tienes derecho a desistir de tu compra en <strong>14 días naturales</strong> desde que recibes el pedido, sin necesidad de justificarlo.</p>
<h3>Cómo hacerlo</h3>
<ol>
  <li>Escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a> diciendo que quieres desistir e indica tu número de pedido y el producto.</li>
  <li>Te confirmamos y te explicamos cómo devolverlo. La dirección de devolución es: [[DIRECCION_DEVOLUCIONES]].</li>
  <li>Envía el producto en un máximo de 14 días naturales desde que nos comunicaste tu decisión.</li>
  <li>Cuando lo recibimos y lo revisamos, hacemos el reembolso.</li>
</ol>
<h3>Condiciones</h3>
<ul>
  <li>El producto debe llegar en buen estado, con sus accesorios y, si es posible, en su embalaje original. Puedes abrirlo y probarlo lo necesario para ver cómo es y cómo funciona. Si lo usas más de lo necesario y pierde valor, podemos descontar esa diferencia del reembolso.</li>
  <li>Los costes de enviar la devolución corren por cuenta del cliente, salvo que el producto sea defectuoso o haya un error nuestro.<!--OPCIONAL:DEVOLUCION_GRATIS--> [[DEVOLUCION_GRATIS]]<!--/OPCIONAL--></li>
  <li>El reembolso se hace por el mismo medio de pago que usaste, en un máximo de 14 días naturales desde que nos comunicas tu decisión. Podemos esperar a recibir el producto, o a que demuestres que lo has enviado, antes de reembolsar.</li>
</ul>

<h2>Productos defectuosos o que no coinciden</h2>
<p>Si recibes algo con un defecto o que no es lo que pediste, escríbenos con tu número de pedido y una foto. Los productos nuevos tienen 3 años de garantía legal desde la entrega. Reparamos o sustituimos sin coste para ti. Si no fuera posible, te devolvemos el dinero o te hacemos una rebaja proporcional.</p>
```

### PÁGINA · Contacto · handle `contact` (actualizar)

```html
<p>¿Dudas sobre un producto, un pedido o una devolución? Escríbenos con el formulario de abajo o a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>.</p>
<p>Si es sobre un pedido, incluye tu número de pedido. Lo encuentras en el email de confirmación.</p>
<!--OPCIONAL:CONTACTO_EXTRA-->
<p>También en Instagram: [[INSTAGRAM]]. Teléfono: [[TELEFONO]].</p>
<!--/OPCIONAL-->
```

### PÁGINA · Aviso legal · handle `aviso-legal`

```html
<p>En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), te informamos de los datos del titular de este sitio web.</p>

<h2>Titular</h2>
<ul>
  <li><strong>Titular:</strong> [[RAZON_SOCIAL]]</li>
  <li><strong>NIF/CIF:</strong> [[NIF]]</li>
  <li><strong>Domicilio:</strong> [[DOMICILIO]]</li>
  <li><strong>Email:</strong> <a href="mailto:[[EMAIL]]">[[EMAIL]]</a></li>
  <li><strong>Sitio web:</strong> www.ehorabrand.com</li>
</ul>

<h2>Condiciones de uso</h2>
<p>El acceso y el uso de este sitio web te atribuyen la condición de usuario e implican la aceptación de estas condiciones. Te comprometes a usarlo de forma lícita y a no hacer nada que pueda dañar el sitio, a sus usuarios o a terceros.</p>

<h2>Propiedad intelectual</h2>
<p>Los textos, fotografías, imágenes, logotipos, marcas y el diseño de este sitio pertenecen al titular o se usan con permiso. No se pueden copiar, distribuir ni modificar sin autorización expresa.</p>

<h2>Responsabilidad</h2>
<p>Ponemos el máximo cuidado en que la información del sitio sea correcta y esté actualizada, pero no garantizamos que no haya errores ni interrupciones. Los enlaces a sitios de terceros son una ayuda para el usuario; no nos hacemos responsables de su contenido.</p>

<h2>Ley aplicable</h2>
<p>Estas condiciones se rigen por la ley española. Si eres consumidor, para cualquier conflicto serán competentes los juzgados y tribunales que la ley establezca para tu domicilio.</p>
```

### PÁGINA · Política de cookies · handle `politica-de-cookies`

```html
<p>Este sitio usa cookies y tecnologías parecidas. Aquí te explicamos qué son, cuáles usamos y cómo controlarlas.</p>

<h2>Qué son las cookies</h2>
<p>Son pequeños archivos que se guardan en tu navegador cuando visitas una web. Sirven para que el sitio funcione, recuerde tus preferencias y nos ayude a entender cómo se usa.</p>

<h2>Cuáles usamos</h2>
<ul>
  <li><strong>Necesarias:</strong> hacen que la tienda funcione (por ejemplo, recordar lo que hay en tu carrito o mantener tu sesión). No necesitan tu consentimiento.</li>
  <li><strong>Analíticas:</strong> nos dicen cuántas personas visitan la tienda y qué páginas ven, para mejorarla. Solo se activan si las aceptas.</li>
  <li><strong>De marketing:</strong> sirven para mostrarte publicidad relacionada con tu interés en nuestros productos. Solo se activan si las aceptas.</li>
</ul>
<p>La plataforma de la tienda (Shopify) y los servicios que conectamos pueden instalar sus propias cookies. Puedes ver y cambiar tu elección en cualquier momento desde el aviso de cookies de la tienda.</p>

<h2>Cómo desactivarlas</h2>
<p>También puedes bloquearlas o borrarlas desde la configuración de tu navegador. Si bloqueas las necesarias, es posible que la tienda no funcione bien.</p>

<h2>Más información</h2>
<p>Si tienes dudas sobre las cookies, escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>. Más datos sobre cómo tratamos tu información personal, en nuestra <a href="/policies/privacy-policy">política de privacidad</a>.</p>
```

### POLÍTICA DE ENVÍO (política de la tienda)

Usa el mismo HTML de la sección «Envíos» de la página **Envíos y devoluciones** (desde `<h2>Envíos</h2>` hasta el último párrafo de esa sección), con los mismos campos ya sustituidos.

### POLÍTICA DE DEVOLUCIONES (política de reembolso de la tienda)

Usa el mismo HTML de las secciones «Devoluciones» y «Productos defectuosos o que no coinciden» de la página **Envíos y devoluciones**, con los campos ya sustituidos.

### CONDICIONES DE VENTA

```html
<p>Estas condiciones regulan las compras que haces en www.ehorabrand.com. Al hacer un pedido, las aceptas.</p>

<h2>1. Quiénes somos</h2>
<p>Vendedor: [[RAZON_SOCIAL]], NIF/CIF [[NIF]], con domicilio en [[DOMICILIO]]. Contacto: <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>.</p>

<h2>2. Productos y precios</h2>
<p>Las características de cada producto están en su página. Los precios se muestran en euros con los impuestos incluidos. Los gastos de envío, si los hay, se indican antes de que pagues. Podemos cambiar los precios en cualquier momento, pero se aplica el precio que veías al hacer tu pedido.</p>

<h2>3. Cómo comprar</h2>
<p>Añade los productos al carrito, comprueba el resumen y sigue los pasos hasta el pago. El contrato se formaliza cuando recibes el email de confirmación del pedido. Recibirás ese email en la dirección que nos hayas dado. Revisa que los datos sean correctos antes de pagar.</p>

<h2>4. Pago</h2>
<p>Puedes pagar con los medios que aparecen al finalizar la compra. Los pagos se procesan a través de plataformas de pago seguras; nosotros no vemos ni guardamos los datos completos de tu tarjeta.</p>

<h2>5. Entrega</h2>
<p>Enviamos a los países y con los plazos que indicamos en <a href="/pages/envios-y-devoluciones">Envíos y devoluciones</a>. Si no se puede entregar en el plazo previsto, te lo comunicamos.</p>

<h2>6. Derecho de desistimiento</h2>
<p>Como consumidor, puedes desistir de la compra en 14 días naturales desde que recibes el pedido, sin necesidad de justificarlo. El procedimiento y las condiciones están en <a href="/pages/envios-y-devoluciones">Envíos y devoluciones</a>.</p>

<h2>7. Garantía legal</h2>
<p>Los productos nuevos tienen una garantía legal de 3 años desde la entrega. Si el producto no es conforme, tienes derecho a que lo reparemos o lo sustituyamos sin coste. Si no fuera posible, a una rebaja del precio o a la resolución del contrato.</p>

<h2>8. Atención al cliente y reclamaciones</h2>
<p>Para cualquier duda o queja, escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a>. Si no estás conforme con la solución, puedes acudir a los servicios de consumo de tu comunidad autónoma.</p>

<h2>9. Datos personales</h2>
<p>Cómo tratamos tus datos, en la <a href="/policies/privacy-policy">política de privacidad</a>.</p>

<h2>10. Ley aplicable</h2>
<p>Estas condiciones se rigen por la ley española. Si eres consumidor, los juzgados competentes serán los de tu domicilio.</p>
```

### POLÍTICA DE PRIVACIDAD

```html
<p>Esta política explica cómo tratamos tus datos personales cuando visitas www.ehorabrand.com o compras en la tienda, de acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018.</p>

<h2>Responsable</h2>
<ul>
  <li><strong>Responsable:</strong> [[RAZON_SOCIAL]], NIF/CIF [[NIF]]</li>
  <li><strong>Domicilio:</strong> [[DOMICILIO]]</li>
  <li><strong>Email:</strong> <a href="mailto:[[EMAIL]]">[[EMAIL]]</a></li>
</ul>

<h2>Qué datos tratamos y para qué</h2>
<ul>
  <li><strong>Gestionar tu pedido</strong> (nombre, dirección, email, teléfono, datos del pedido). Base legal: la ejecución del contrato de compra. Conservamos los datos mientras dure la relación y, después, durante los plazos que exijan las obligaciones legales (por ejemplo, las fiscales y contables).</li>
  <li><strong>Atender tus consultas</strong> (los datos que nos das al escribirnos). Base legal: tu consentimiento o el interés legítimo de responderte. Los conservamos el tiempo necesario para atender tu consulta.</li>
  <li><strong>Enviarte comunicaciones comerciales</strong> (tu email), solo si te suscribes. Base legal: tu consentimiento. Puedes darte de baja en cualquier momento desde el enlace de cualquier email.</li>
  <li><strong>Mejorar la tienda</strong> (datos de navegación mediante cookies analíticas o de marketing). Base legal: tu consentimiento. Más información en la <a href="/pages/politica-de-cookies">política de cookies</a>.</li>
</ul>

<h2>A quién se los comunicamos</h2>
<p>Solo a los proveedores que necesitamos para prestarte el servicio, que actúan en nuestro nombre y bajo contrato: la plataforma de la tienda (Shopify), los servicios de pago, las empresas de transporte, los proveedores que preparan y envían los pedidos, nuestro servicio de email ([[HERRAMIENTA_EMAIL]]) y las administraciones públicas cuando la ley lo exige. Algunos de ellos pueden estar fuera del Espacio Económico Europeo; en ese caso exigimos las garantías que establece el RGPD.</p>

<h2>Tus derechos</h2>
<p>Puedes pedirnos acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos. También retirar tu consentimiento cuando lo hayas dado. Escríbenos a <a href="mailto:[[EMAIL]]">[[EMAIL]]</a> indicando qué derecho quieres ejercer. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es">www.aepd.es</a>).</p>

<h2>Cambios</h2>
<p>Si cambiamos esta política, publicaremos aquí la nueva versión.</p>
```

## FIN DEL PROMPT
