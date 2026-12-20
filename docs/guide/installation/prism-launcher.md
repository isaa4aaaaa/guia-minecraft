# Instalar con Prism Launcher

Ten a mano el archivo `.mrpack` del grupo y la cuenta Microsoft con la que compraste Minecraft Java Edition.

1. Elige tu sistema en la [descarga oficial de Prism Launcher](https://prismlauncher.org/download/). Instala el programa y completa el asistente inicial.
2. Abre el menú de cuentas, entra en **Gestionar cuentas** y selecciona **Añadir Microsoft**. Sigue las instrucciones en el navegador y vuelve a Prism cuando Microsoft confirme el inicio de sesión.
3. Pulsa **Añadir instancia → Importar** (*Add Instance → Import*). Selecciona el archivo `.mrpack` que recibiste y confirma.
4. Espera a que Prism descargue los mods y sus dependencias. Cuando aparezca la instancia, ábrela con el botón derecho y selecciona **Editar → Versión**. Comprueba Minecraft **{{@minecraft}}** y Fabric Loader **{{@fabric}}**.
5. Haz doble clic en la instancia para jugar. Si Prism te pide Java, selecciona **Java {{@java}}**. En los paquetes que lo permiten, activa la detección y descarga automática en **Ajustes → Java**. Si ya lo instalaste, usa la detección de instalaciones y selecciona la versión correcta. [Java en Prism](https://prismlauncher.org/wiki/getting-started/installing-java/)
6. Al llegar al menú principal, sigue la [guía de conexión](../connecting).

::: tip El paquete se importa cerrado
Puedes seleccionar el archivo tal como lo recibiste. Prism lee el índice del paquete y coloca los archivos en la instancia. Normalmente puedes omitir la extracción y la copia manual de mods. [Importación en Prism](https://prismlauncher.org/wiki/help-pages/zip-import/)
:::

## Cuánta memoria asignar

Empieza con el valor que propone Prism. Si el registro indica que falta memoria, cierra otras aplicaciones y abre **Editar instancia → Ajustes → Java → Memoria**. Activa el ajuste para esa instancia y aumenta el máximo en pequeños pasos, por ejemplo de 512 MiB. Deja memoria disponible para el sistema y Discord. El grupo aún no ha medido un mínimo para este paquete.
