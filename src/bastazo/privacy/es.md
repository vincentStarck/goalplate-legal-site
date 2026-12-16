# Política de privacidad de Bastazo

> **Traducción de cortesía.** Esta es una traducción al español proporcionada únicamente para tu comodidad. La versión en inglés es la versión legalmente vinculante; en caso de cualquier conflicto o discrepancia entre esta traducción y el original en inglés, prevalece la versión en inglés. Puedes consultar la versión en inglés en [goalplate.app/bastazo/privacy](/bastazo/privacy).

**Última actualización:** 16 de diciembre de 2026

**Responsable:** Eric Vicente Zepeda Juarez, desarrollador independiente ("nosotros"). Contacto: [vincent.starck@gmail.com](mailto:vincent.starck@gmail.com).

Bastazo es un juego de palabras en vivo (el Basta de siempre, también llamado Stop o Tutti Frutti) para 2 a 10 personas en la misma mesa, cada una con su teléfono, para iOS, Android y la web. Esta política explica qué datos se tratan cuando lo usas. Se aplica solo a Bastazo.

## Sin cuentas

Bastazo no tiene cuentas y no te pide correo, teléfono ni ningún otro dato de contacto. Para jugar solo escribes un nombre, que puede ser un apodo.

## Datos que trata nuestro servidor de juego

Para jugar juntos, cada teléfono se conecta a nuestro propio servidor de salas. Mientras una sala existe, el servidor guarda en memoria:

- el nombre de cada jugador,
- las respuestas y los votos de cada ronda, y los puntos.

Los demás jugadores de la sala ven tu nombre, tus respuestas y cómo quedaron los votos. Salvo el registro de respuestas desconocidas que se explica abajo, nada de esto se escribe en disco ni en nuestros registros, y la sala se borra cuando todos salen o tras 10 minutos sin actividad.

**Respuestas desconocidas.** Cuando la mesa vota una respuesta que no está en nuestras listas, el servidor registra la hora, el idioma, la categoría y la letra, la respuesta en forma normalizada (en minúsculas y sin acentos), el número de votos a favor y en contra y si la respuesta se aceptó. Este registro no contiene nombres, códigos de sala, identificadores de jugador ni direcciones IP, y no se registran respuestas con dígitos o de más de 40 caracteres. Lo usamos solo para mejorar las listas de palabras y lo conservamos mientras sirva para eso. Como no se puede relacionar con nadie, no podemos encontrar ni borrar las entradas de una persona en concreto.

**Dirección IP.** El servidor usa tu dirección IP en memoria para limitar el número de conexiones y de intentos fallidos de entrar a una sala desde una misma dirección, y así proteger el servicio de abusos. No se guarda en registros. El tráfico llega al servidor a través de Cloudflare, que actúa como nuestro proveedor de red.

**Configuración de anuncios.** Al abrirse, y de nuevo cada cierto tiempo mientras la usas, la app lee de nuestro servidor la configuración de anuncios vigente, por ejemplo cada cuánto pueden aparecer. La app no añade nada sobre ti a esta consulta: ni nombre, ni sala, ni identificadores, ni datos de la partida. Como cualquier conexión a internet, lleva datos técnicos (la dirección IP y el tipo de dispositivo o navegador), que nuestro servidor no registra.

## Datos guardados en tu dispositivo

Tu nombre, la sala en la que estás (para que puedas volver a conectarte) y el idioma de la interfaz se guardan solo en tu dispositivo y se borran al desinstalar la app (o al borrar los datos del sitio en el navegador).

La app (no la versión web) guarda además en tu dispositivo el número de partidas que has terminado, en total y desde el último anuncio, el código de la sala de la última partida terminada (para no contarla dos veces), la hora del último anuncio, la última configuración de anuncios leída de nuestro servidor y el último estado del consentimiento de Google (si se pueden mostrar anuncios y si hace falta el botón «Opciones de privacidad»). Sirven para espaciar los anuncios y para que tu elección de consentimiento siga vigente si el servicio de consentimiento de Google no responde durante un tiempo; ese estado guardado solo lo usamos hasta 30 días. Nunca salen de tu dispositivo y se borran al desinstalar la app.

## Cámara

La app pide acceso a la cámara solo para escanear el código QR de una sala. La imagen se procesa en tu dispositivo; no se guarda ni se envía ninguna foto ni video.

## Publicidad (Google AdMob)

La app de Bastazo es gratis y muestra anuncios de Google AdMob, un servicio de Google LLC / Google Ireland Ltd., solo cuando termina una partida (nunca durante una ronda). La versión web no muestra anuncios. Para mostrar y medir anuncios, el SDK de Google puede recoger:

- el identificador de publicidad del dispositivo (IDFA en iOS, solo si lo permites en el aviso de seguimiento; ID de publicidad en Android),
- la dirección IP y la ubicación aproximada que se deriva de ella,
- información del dispositivo y del sistema, e interacciones con los anuncios,
- datos de diagnóstico y fallos del propio SDK.

Google trata estos datos según su propia política: [policies.google.com/privacy](https://policies.google.com/privacy) y [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).

**Consentimiento.** Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, la app te muestra el formulario de consentimiento de Google antes de pedir anuncios personalizados. En iOS, la app te pregunta si permites el seguimiento (App Tracking Transparency); si dices que no, los anuncios siguen apareciendo pero no se personalizan con el IDFA. Puedes cambiar tu decisión en cualquier momento: el consentimiento de Google, desde el botón «Opciones de privacidad» de la pantalla de inicio (aparece cuando la normativa de tu región lo exige); el seguimiento y el identificador de publicidad, en los ajustes del sistema (iOS: Ajustes › Privacidad y seguridad › Rastreo; Android: Ajustes › Privacidad › Anuncios).

## Menores

Bastazo no está dirigida a menores de 13 años y no recoge a sabiendas datos de menores.

## Tus derechos

No guardamos datos que te identifiquen: las salas se borran solas y el registro de respuestas desconocidas es anónimo, así que no tenemos nada ligado a ti que darte, corregir o borrar. Para los datos que trata Google, consulta su política o usa [myaccount.google.com](https://myaccount.google.com). Para cualquier duda: [vincent.starck@gmail.com](mailto:vincent.starck@gmail.com). Si estás en la UE, puedes reclamar ante tu autoridad de protección de datos.

## Cambios

Si esta política cambia, publicaremos la nueva versión en esta misma dirección con su fecha.
