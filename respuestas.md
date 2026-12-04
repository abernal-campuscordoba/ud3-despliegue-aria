# # Respuestas · UD3 Servidores de aplicaciones
Nombre y apellidos: Antonio Jesús Bernal Alonso.
Grupo: 2º DAW

1. ¿Qué diferencia hay entre un servidor web y uno de aplicaciones?
 Pon un ejemplo de contenido estático y otro dinámico de tu práctica.
 De las tres capas, ¿cuál no tiene un servidor propio y qué
 consecuencia tiene al reiniciar?

Un servidor web sirve principalmente recursos estáticos (HTML, CSS, imágenes, archivos) y gestiona conexiones HTTP; un servidor de aplicaciones (como Apache Tomcat o un servidor Node.js/Express) ejecuta lógica de negocio, código dinámico (servlets, JSP, rutas/APIs) y genera respuestas en tiempo de ejecución.

2. ¿Cuándo se ejecutaron init(), doGet() y destroy()? ¿Por qué el
 contador volvió a 1? ¿Qué relación hay entre una JSP y un servlet?

init(): Cuando Tomcat carga/inicializa el servlet (por ejemplo, en la primera petición tras arrancar o al pulsar Arrancar / Start en Tomcat Manager).

doGet(): Cada vez que llega una petición HTTP GET a la URL mapeada al servlet.

destroy(): Cuando se detiene o descarga la aplicación/servlet (por ejemplo, al pulsar Parar / Stop en Tomcat Manager o al apagar Tomcat).

Relación entre una JSP y un servlet: Una JSP (JavaServer Pages) es una plantilla pensada para escribir HTML mezclando código Java y que el contenedor (Tomcat) traduce y compila internamente en un servlet antes de ejecutarla. En el fondo, toda JSP termina ejecutándose como un servlet.

3. ¿Qué hace mvn package antes de generar el WAR? ¿Por qué no se
 incluye en él la API de Servlets? ¿Para qué sirve web.xml?

Qué hace mvn package antes de generar el WAR: Ejecuta las fases previas del ciclo de vida de Maven (validate, compile, test-compile, test, etc.), compila las clases Java (src/main/java), copia recursos (src/main/resources y src/main/webapp) y ejecuta las pruebas unitarias antes de empaquetar el resultado en el archivo .war dentro de target/.

Por qué no se incluye la API de Servlets en el WAR: Porque en pom.xml tiene ámbito (scope) provided. Eso indica que ya la proporciona el servidor de aplicaciones en tiempo de ejecución (Tomcat 11), por lo que Maven la usa para compilar pero no la mete dentro de WEB-INF/lib (evitando conflictos de clases o versiones distintas a las del contenedor).

Para qué sirve web.xml: Es el descriptor de despliegue de la aplicación web Java (WEB-INF/web.xml), donde se configuran elementos como el mapeo de servlets a URLs (<servlet> y <servlet-mapping>), páginas de error (<error-page>, como la 404 personalizada), parámetros de contexto o seguridad.

4. ¿Cómo llegó el error de la 1.1.0 a producción? ¿Por qué la
 corrección es la 1.1.1 y no la 1.2.0? ¿Qué habría cambiado con
 blue-green o con canary?

Cómo llegó el error de la 1.1.0 a producción: Porque un cambio con fallo (por ejemplo, un precio incorrecto como el del café en precios.js o un fallo no detectado antes del despliegue) superó el control previo o se integró/desplegó sin que una prueba lo bloqueara a tiempo.

Por qué la corrección es 1.1.1 y no 1.2.0: Siguiendo Semantic Versioning (MAJOR.MINOR.PATCH), un cambio en el tercer dígito (PATCH, de 1.1.0 a 1.1.1) indica una corrección de errores (bugfix) compatible hacia atrás sin añadir nuevas funcionalidades; el segundo dígito (MINOR, 1.2.0) se reserva para nuevas funcionalidades compatibles.

Blue-green: Mantienes dos entornos idénticos (blue y green). Despliegas la nueva versión en el inactivo y cambias el tráfico de golpe; si falla, haces rollback inmediato volviendo el tráfico al entorno anterior sin apenas tiempo de caída.

Canary: Envías la nueva versión solo a un pequeño porcentaje de usuarios/peticiones primero, monitorizas errores y métricas, y solo amplías al 100 % si todo va bien (limitando el impacto del fallo a una minoría).

5. ¿Qué diferencia hay entre package.json y package-lock.json?
 ¿Qué cambió entre desarrollo y producción sin tocar el código?
 ¿Qué aportarían PM2 y Nginx?

package.json define los metadatos del proyecto, los scripts y los rangos de versiones de dependencias.

package-lock.json fija el árbol exacto de versiones instaladas (incluidas las dependencias transitivas y sus hashes/URLs) para que npm ci reproduzca exactamente la misma instalación en cualquier máquina o en CI.

6. ¿Tu pipeline hace distribución o implementación continua? ¿Por qué?
 ¿Qué habría que añadir para pasar de una a otra?

Qué hace el pipeline actual (ci.yml): Realiza Integración Continua (CI) y Distribución/Entrega Continua (Continuous Delivery) (validación de Java y Node, empaquetado del WAR y subida del artefacto carta-war), no implementación/despliegue continuo automático a un entorno de producción real.

Por qué: Porque los jobs compilan, prueban y suben el artefacto (o imprimen un mensaje de validación), pero no despliegan automáticamente el artefacto/servicio en un servidor destino (como Tomcat o un servidor de producción).

Qué habría que añadir para pasar a implementación continua (Continuous Deployment): Un job de despliegue posterior a entrega (con credenciales/secretos de despliegue y needs: [entrega]) que copie el artefacto o actualice el código en el servidor destino y reinicie/recargue el servicio (por ejemplo, desplegando el WAR en Tomcat o actualizando y reiniciando pedidos-node con PM2), idealmente con validaciones/pruebas post-despliegue.

Fin.