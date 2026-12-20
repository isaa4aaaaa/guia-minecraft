<script setup>
import server from '../data/server.json'
</script>

# Entrar al servidor

El servidor de apertura verifica la sesión de una cuenta Microsoft que tenga Java Edition. Si estás haciendo la prueba con Ely.by, sigue el [recorrido de Freesm Launcher para la prueba de EasyAuth](./installation/freesm-launcher).

1. Abre la instancia del grupo. En el launcher, comprueba Minecraft **{{@minecraft}}**, Fabric Loader **{{@fabric}}** y que importaste la revisión del modpack que se está usando en Discord.
2. Desde el menú del juego, entra en **Multijugador** (*Multiplayer*). Acepta el aviso inicial si aparece.
3. Pulsa **Añadir servidor**. El nombre es una etiqueta personal, por ejemplo «Servidor de amigos».
4. En **Dirección del servidor**, pega la dirección de playit.gg que te pase el equipo en Discord. Copia también el puerto si viene incluido. El campo de referencia de esta guía es <code>{{ server.address ?? '[DIRECCIÓN PENDIENTE — pedir en Discord]' }}</code>.
5. Pulsa **Hecho**, selecciona la entrada y elige **Entrar al servidor**. Cuando aparezcas en el mundo, puedes [preparar el chat de voz](./voice-chat).

::: tip Si aparece «incompatible»
Copia el mensaje antes de cerrar la pantalla. Compara primero la versión del juego y luego la revisión del pack. Si indica un mod concreto, consulta [mods faltantes o incompatibles](./troubleshooting#mods).
:::
