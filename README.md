# Editar la guía

La portada está en `docs/index.md`. Los pasos están en `docs/guide/installation/` y la conexión en `docs/guide/connecting.md`. El método con ZIP está en `docs/guide/installation/official-launcher.md` y las fotos y discos en `docs/guide/discord.md`. Cambia los nombres de los canales por los que usáis en Discord.

## Capturas que vale la pena tomar

Guarda los PNG en `docs/public/screenshots/`. Recorta la ventana, conserva el título y el botón relevante, y tapa nombres de cuenta, claves y la dirección privada. Las filas siguen el orden de lectura. Las dos capturas de Windows pueden ir juntas dentro de un desplegable debajo del paso de Windows.

| Nombre | Qué mostrar | Dónde ponerla |
| --- | --- | --- |
| `windows-aviso.png` | Primer aviso real al abrir Freesm en Windows. Deben leerse «Windows protegió su PC» y «Más información». | Freesm Launcher, paso de Windows. |
| `windows-ejecutar.png` | El mismo aviso después de pulsar «Más información», con el nombre real del instalador y «Ejecutar de todas formas». | Junto a la anterior. |
| `importar-mrpack.png` | En Prism o Freesm, abre Añadir instancia → Importar, elige el archivo y captura la ventana antes de confirmar. Deben verse «Importar», `server.mrpack` y el botón de confirmación. Recorta la ruta personal. | Instalación con Prism o Freesm, después de elegir Importar. |
| `zip-mods.png` | En el explorador, abre el directorio del perfil y luego `mods`. Deja visibles el último tramo de la ruta y dos o tres nombres con extensión `.jar`. | Instalación manual, después del paso 5. |
| `exposure-yunque.png` | En el yunque, muestra el proyector en la entrada, el campo de nombre y el proyector en la salida. Oculta los parámetros del enlace de Discord. | Fotos y discos, después del paso 2 de Exposure. |
| `exposure-filtro.png` | Abre los accesorios de la cámara y pasa el cursor sobre el proyector colocado en la ranura del filtro. Deja visible la película cargada. | Fotos y discos, después del paso 3 de Exposure. |
| `etched-grabado.png` | Mesa de grabado con el disco en blanco, el campo de URL y el disco de salida listo para recoger. Usa un enlace de ejemplo tuyo que puedas mostrar. | Fotos y discos, después del paso 2 de Etched. |

Añade una línea en blanco después del paso e inserta la imagen. Dentro de una lista numerada, aplica tres espacios delante del Markdown para que la imagen quede dentro del paso:

```md
   ![En Importar, server.mrpack ya está seleccionado.](/screenshots/importar-mrpack.png)
```

Para ver los cambios ejecuta `npm run docs:dev`. Para compilar, `npm run docs:build`. GitHub Pages publica los cambios que subas a `main`.
