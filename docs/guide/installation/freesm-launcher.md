# Freesm Launcher con una cuenta Ely.by

::: info Qué puedes probar
Puedes usar Ely.by para abrir un mundo local o participar en la **prueba por playit.gg con EasyAuth** si tienes invitación. El servidor de apertura con autenticación Microsoft requiere una cuenta con Java Edition. Falta validar el recorrido completo con Freesm en la MacBook.
:::

## 1. Instala el launcher

- **MacBook Air.** En la última versión estable, despliega **Assets** y descarga el archivo que empieza por `FreesmLauncher-macOS-` y termina en `.dmg`. Ábrelo, arrastra la aplicación a **Aplicaciones** y ejecútala desde allí. [Descarga oficial para macOS](https://github.com/FreesmTeam/FreesmLauncher/releases/latest)
- **Fedora.** Para la prueba de control con una cuenta Microsoft puedes [usar Prism](./prism-launcher). Si quieres probar Freesm Launcher también aquí, descarga el **AppImage Linux** de tu arquitectura (`uname -m`: x86_64 o aarch64). En Propiedades del archivo habilita el permiso de ejecución y ábrelo. [Descargas de Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher/releases)
- **Windows.** En las publicaciones del proyecto, descarga el instalador *Setup* que corresponda a tu arquitectura y completa el asistente. [Descargas de Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher/releases)

## 2. Crea la cuenta y vincúlala

1. Abre el [registro oficial de Ely.by](https://account.ely.by/register). Elige tu nombre de jugador, usa un correo al que tengas acceso y completa la confirmación que te pida el sitio. Esta cuenta es independiente de la licencia de Java Edition.
2. En Freesm Launcher abre el selector de cuentas y la administración de cuentas. Elige **Ely.by** como proveedor.
3. Sigue el flujo de autorización que abra Freesm. Si te dirige al navegador, continúa allí. Comprueba que el inicio de sesión pertenece a Ely.by, inicia sesión allí y autoriza el acceso. Regresa al launcher y selecciona el perfil que muestra tu nombre de Ely.by. [Cómo inicia sesión Freesm Launcher](https://github.com/FreesmTeam/FreesmLauncher)

## 3. Importa el pack y comprueba la Mac

1. Ten a mano el mismo `.mrpack` que se preparó en Fedora. Cuando se publique para el grupo, se compartirá en Discord. Déjalo cerrado.
2. Pulsa **Añadir instancia → Importar**, elige ese archivo y espera a que terminen las descargas. Si la revisión lleva algún archivo manual de CurseForge, sigue la nota de esa revisión y colócalo en la carpeta `mods/` **de esta instancia**.
3. En **Editar instancia → Versión** comprueba **Minecraft {{@minecraft}}** y **Fabric Loader {{@fabric}}**. En los ajustes de Java de esa instancia selecciona **Java {{@java}}** para tu arquitectura. En **Mods** comprueba que hay una sola Fabric API.
4. Inicia esa instancia, entra en **Un jugador** y crea un mundo creativo de prueba. Busca un mueble de Handcrafted y uno de Let's Do Furniture, colócalos y vuelve a abrir el mundo. Si ambos siguen ahí, ya comprobaste la importación, la carga de contenido y el guardado local.
5. Si falla antes del menú, guarda el primer error de Fabric y sigue la [solución de problemas](../troubleshooting). Al llegar al menú, continúa abajo si tienes invitación a la prueba de EasyAuth.

## Si te invitaron a la prueba de EasyAuth

1. Pasa tu nombre de jugador a quien administra el servidor para que te añada a la whitelist. Recibirás por privado la dirección pública de juego de playit.gg y la clave de alta.
2. Abre la instancia del grupo con tu perfil Ely.by. En **Multijugador → Añadir servidor** pega la dirección TCP completa, incluido el puerto si aparece.
3. En la primera conexión, sigue el aviso de EasyAuth para usar la clave de alta y registrar una contraseña personal de este servidor. Escribe los comandos en tu cliente. Guarda la contraseña de Ely.by para su página web.
4. Sal y vuelve a entrar. Cuando EasyAuth pida `/login`, usa tu contraseña personal. Si ves un aviso de whitelist o sesión inválida, envía el texto del error al administrador sin incluir contraseñas.

::: tip Prueba simultánea
Para tener a dos jugadores dentro del servidor de apertura con autenticación Microsoft, cada portátil necesita una sesión distinta con su propia licencia Java Edition. Con una sola licencia puedes probar el acceso desde ambos equipos por turnos y hacer la prueba local de Ely.by en paralelo.
:::
