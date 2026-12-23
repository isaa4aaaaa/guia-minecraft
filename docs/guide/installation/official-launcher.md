# Instalar con el launcher oficial

Para instalar a mano, pide `server.zip` en Discord. Si tienes `server.mrpack`, lo más sencillo es [importarlo en Prism](./prism-launcher).

1. Abre el [launcher oficial de Minecraft](https://www.minecraft.net/download), entra con tu cuenta Microsoft y selecciona **Minecraft: Java Edition**.
2. En **Instalaciones → Nueva instalación**, selecciona el lanzamiento **{{@minecraft}}**, guarda el perfil e inicia el juego una vez. Al llegar al menú, cierra el juego y el launcher.
3. Descarga el [instalador oficial de Fabric](https://fabricmc.net/use/installer/). En la pestaña **Client**, selecciona Minecraft **{{@minecraft}}** y Loader **{{@fabric}}**. Conserva la carpeta del launcher, marca la creación del perfil y pulsa **Install**. [Instrucciones de Fabric por sistema](https://docs.fabricmc.net/players/installing-fabric/)
4. Vuelve a **Instalaciones** y edita el perfil Fabric recién creado. Si no aparece, activa el filtro de instalaciones modificadas. En **Directorio del juego**, elige una carpeta vacía dedicada al servidor y guarda el cambio.
5. Extrae `server.zip` en el directorio del juego de ese perfil. Al abrir la carpeta `mods` debes ver directamente los 79 archivos JAR.
6. Selecciona el perfil Fabric y pulsa **Jugar**. Si configuraste un ejecutable de Java personalizado, comprueba que sea Java {{@java}}. Cuando aparezca el menú, continúa con la [conexión](../connecting).

## Carpetas predeterminadas

Si dejaste vacío el directorio del perfil, estas son las rutas habituales del launcher oficial. Si elegiste una carpeta dedicada, usa la subcarpeta `mods` de esa carpeta. [Instalación de mods en Fabric](https://docs.fabricmc.net/players/installing-mods)

::: code-group
```text [Windows]
%APPDATA%\.minecraft\mods
```

```text [macOS]
~/Library/Application Support/minecraft/mods
```

```text [Linux]
~/.minecraft/mods
```
:::

::: warning Al actualizar el paquete
Los archivos deben corresponder a la edición, al cargador y a la revisión exacta del pack. Mezclar dos revisiones puede dejar copias duplicadas de un mod. Prepara un perfil nuevo y conserva el anterior hasta comprobar que puedes entrar.
:::
