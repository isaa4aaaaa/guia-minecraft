# Instalar con el launcher oficial

Video por si te da flojera, OJO que en la version de fabric debe ser 1.21.1,  NO descargues el fabricAPI mod que dice, descarga el zip, descomprímelo y solo usa el video de guia para encontrar la carpeta: https://www.youtube.com/watch?v=RpN94a2q8JI 

:::tip Si ya tienes mods en la carpeta
Si cuando abres la carpeta ya hay mods tienes que quitarlos y ponerlos en otra carpeta, por eso mejor te recomiendo instalar prism launcher es mas facil organizar tus distintas instancias de miencraft
:::

Para instalar a mano, descarga `server.zip` desde la liga en Discord. 

1. Abre el [launcher oficial de Minecraft](https://www.minecraft.net/download), entra con tu cuenta Microsoft y selecciona **Minecraft: Java Edition**.
2. Descarga el [instalador oficial de Fabric](https://fabricmc.net/use/installer/). En la pestaña **Client**, selecciona Minecraft **{{@minecraft}}** y Loader **{{@fabric}}**. Conserva la carpeta del launcher, marca la creación del perfil y pulsa **Install**. [Instrucciones de Fabric por sistema](https://docs.fabricmc.net/players/installing-fabric/)
3. Vuelve a **Instalaciones** y edita el perfil Fabric recién creado. Si no aparece, activa el filtro de instalaciones modificadas. En **Directorio del juego**, elige una carpeta vacía dedicada al servidor y guarda el cambio.
4. Extrae `server.zip` en el directorio del juego que elegiste. El ZIP ya trae la carpeta `mods` con los archivos `.jar` dentro.  
5. Selecciona el perfil Fabric y pulsa **Jugar**. Si configuraste un ejecutable de Java personalizado, comprueba que sea Java {{@java}}. Cuando aparezca el menú, entra en **Multijugador → Añadir servidor** y pega la dirección del Discord.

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