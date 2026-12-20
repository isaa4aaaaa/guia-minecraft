# Resolver problemas

Empieza por el momento en que aparece el error. Si necesitas ayuda, comparte en el Discord privado el texto exacto, tu sistema, el launcher y la revisión del paquete.

## El juego pide otra versión de Java

1. Abre los ajustes de Java de **la instancia que falla**. La versión que usa el launcher puede diferir de la que muestra la terminal.
2. Selecciona Java **{{@java}}** para Minecraft **{{@minecraft}}** y vuelve a iniciar. En Prism puedes usar la detección de Java. [Ajustes de Java](https://prismlauncher.org/wiki/getting-started/installing-java/)

## Arranca Minecraft sin Fabric o con otra versión

1. Cierra el juego. En Prism, abre **Editar → Versión**. En el launcher oficial, abre **Instalaciones** y revisa el perfil seleccionado.
2. Comprueba Minecraft **{{@minecraft}}** y Fabric Loader **{{@fabric}}**. Si aparece un perfil del juego base, selecciona la instancia importada o repite la [instalación de Fabric](./installation/official-launcher).

## Mods faltantes o incompatibles {#mods}

1. Anota el primer mod y la versión que menciona Fabric. Comprueba que estás abriendo la carpeta de juego de la instancia correcta.
2. Si usas Prism, importa la revisión vigente del paquete en una instancia nueva. Si instalaste manualmente, busca dependencias ausentes, archivos para otro cargador y dos versiones del mismo mod.
3. Inicia la copia limpia antes de añadir extras. Conserva la anterior para recuperar capturas o mundos locales.

## El juego se queda sin memoria

Busca `OutOfMemoryError` en el registro. Cierra otras aplicaciones y comprueba el máximo asignado en los ajustes de la instancia. Haz un cambio pequeño y vuelve a probar. Si el error indica que Java no puede reservar memoria al arrancar, reduce el máximo y comprueba la memoria disponible. [Ajustar la memoria en Prism](./installation/prism-launcher#cuanta-memoria-asignar)

## El juego se cierra de golpe

1. Abre la carpeta de Minecraft de la instancia. Busca el informe más reciente en `crash-reports`. Si no se generó, abre `logs/latest.log` antes de volver a iniciar el juego.
2. Guarda el primer error y las líneas que lo rodean. Un código de salida por sí solo suele ser insuficiente para identificar la causa.
3. Comparte el fragmento en Discord después de ocultar nombres de usuario locales, rutas personales, tokens y direcciones privadas. [Informes de cierre en Fabric](https://docs.fabricmc.net/players/troubleshooting/crash-reports)

## No se puede conectar

1. Copia de nuevo la dirección vigente desde Discord, con el puerto si se indicó uno. Comprueba que estás en **Java Edition → Multijugador**.
2. Si el mensaje menciona una versión incompatible, verifica la versión del juego y el pack antes de tocar la red.
3. Si se agota el tiempo de espera, pregunta si alguien más puede entrar. Si falla para todos, avisa al equipo para que revise el servidor y el túnel de playit.gg.

## Error de autenticación o de lista de invitados

- **Sesión inválida**. Cierra el juego, vuelve a iniciar sesión en el launcher con la cuenta propietaria de Java Edition y abre otra vez la instancia.
- **No estás en la whitelist**. Confirma tu nombre de jugador con quien administra el servidor para que compruebe la invitación.
- **Cuenta offline o Ely.by**. El servidor de apertura verifica sesiones Microsoft. Con Ely.by, un rechazo de sesión es el resultado esperado. Consulta la [prueba local](./installation/freesm-launcher). Comunica el tipo de cuenta y el mensaje que aparece. Conserva en privado tu contraseña y los códigos de inicio de sesión.
