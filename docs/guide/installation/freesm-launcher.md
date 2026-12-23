# Freesm Launcher con una cuenta Ely.by

Si entras con Ely.by, pasa al grupo tu nombre de jugador tal como aparece en Freesm. Lo necesitamos para invitarte al servidor.

## 1. Instala el launcher

- **MacBook Air.** En la última versión estable, despliega **Assets** y descarga el archivo que empieza por `FreesmLauncher-macOS-` y termina en `.dmg`. Ábrelo, arrastra la aplicación a **Aplicaciones** y ejecútala desde allí. [Descarga oficial para macOS](https://github.com/FreesmTeam/FreesmLauncher/releases/latest)
- **Fedora.** Para la prueba de control con una cuenta Microsoft puedes [usar Prism](./prism-launcher). Si quieres probar Freesm Launcher también aquí, descarga el **AppImage Linux** de tu arquitectura (`uname -m`: x86_64 o aarch64). En Propiedades del archivo habilita el permiso de ejecución y ábrelo. [Descargas de Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher/releases)
- **Windows.** En las publicaciones del proyecto, descarga el instalador *Setup* que corresponda a tu arquitectura y completa el asistente. [Descargas de Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher/releases)

Si Windows muestra **«Windows protegió su PC»**, pulsa **Más información**. Comprueba que el nombre del archivo coincide con el instalador oficial que descargaste. Si coincide, pulsa **Ejecutar de todas formas**. Si Defender indica que detectó una amenaza, detén la instalación.

## 2. Crea la cuenta y vincúlala

1. Abre el [registro oficial de Ely.by](https://account.ely.by/register). Elige tu nombre de jugador, usa un correo al que tengas acceso y completa la confirmación que te pida el sitio. Esta cuenta es independiente de la licencia de Java Edition.
2. En Freesm Launcher abre el selector de cuentas y la administración de cuentas. Elige **Ely.by** como proveedor.
3. Sigue el flujo de autorización que abra Freesm. Si te dirige al navegador, continúa allí. Comprueba que el inicio de sesión pertenece a Ely.by, inicia sesión allí y autoriza el acceso. Regresa al launcher y selecciona el perfil que muestra tu nombre de Ely.by. [Cómo inicia sesión Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher)

## 3. Importa el paquete

1. En **Añadir instancia → Importar**, selecciona `server.mrpack`.
2. En **Editar instancia → Versión**, comprueba Minecraft **{{@minecraft}}** y Fabric Loader **{{@fabric}}**. Usa Java **{{@java}}**.
3. Abre la instancia. Cuando veas el menú de Minecraft, entra en **Multijugador**.

## Primera conexión

1. Pasa tu nombre de jugador a quien administra el servidor para que te añada a la whitelist. Recibirás por privado la dirección pública de juego de playit.gg y la clave de alta.
2. Abre la instancia del grupo con tu perfil Ely.by. En **Multijugador → Añadir servidor** pega la dirección TCP completa, incluido el puerto si aparece.
3. En la primera conexión, sigue el aviso de EasyAuth para usar la clave de alta y registrar una contraseña personal de este servidor. Escribe los comandos en tu cliente. Guarda la contraseña de Ely.by para su página web.
4. Sal y vuelve a entrar. Cuando EasyAuth pida `/login`, usa tu contraseña personal. Si ves un aviso de whitelist o sesión inválida, envía el texto del error al administrador sin incluir contraseñas.
