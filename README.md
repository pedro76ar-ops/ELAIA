# Elaia · Sitio web

Sitio estático (HTML, CSS y JavaScript, sin dependencias) de **Elaia · Consultoría laboral y nómina**.

## Estructura

```
index.html              Página de inicio
aviso-de-privacidad.html
styles.css              Estilos, animaciones y versión para celular
main.js                 Pestañas, preguntas, calculadora, descargas y formularios
favicon.svg
img/                    Fotografías (ver CREDITOS.md)
descargas/              Plantillas descargables (ver descargas/LEEME.md)
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `elaia-sitio`.
2. Sube todo el contenido de esta carpeta a la raíz del repositorio (botón **Add file › Upload files**, o con git):
   ```bash
   git init
   git add .
   git commit -m "Sitio Elaia"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/elaia-sitio.git
   git push -u origin main
   ```
3. En el repositorio: **Settings › Pages › Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)`. Guarda.
4. En uno o dos minutos el sitio queda en `https://TU_USUARIO.github.io/elaia-sitio/`.
5. Para usar **elaia.com.mx**: en **Settings › Pages › Custom domain** escribe el dominio, y en tu proveedor de dominio crea los registros DNS que GitHub indica (registros A hacia GitHub Pages y un CNAME `www`). Activa **Enforce HTTPS**.

## Antes de publicar: pendientes

- [ ] **Datos de ejemplo**: teléfono `55 1234 5678`, «15 años», seguidores de LinkedIn e Instagram, plazos de entrega, fechas y duraciones de videos son inventados. Cámbialos por los reales en `index.html`.
- [ ] **WhatsApp**: el número está en los enlaces `https://wa.me/5215512345678` (busca y reemplaza).
- [ ] **Redes**: `linkedin.com/company/elaia-consultores` e `instagram.com/elaia.mx`. Los enlaces de LinkedIn de Pedro e Ivette apuntan a linkedin.com genérico.
- [ ] **Fotos de los socios**: busca `data-picture-slot` en `index.html` y cambia cada bloque por `<img src="img/pedro.jpg" alt="Pedro Armendáriz Rojas" style="width:100%;height:340px;object-fit:cover">`.
- [ ] **Testimonio**: solo con permiso escrito del cliente.
- [ ] **Aviso de privacidad**: completar `aviso-de-privacidad.html` con el texto revisado por su abogado.
- [ ] **Plantillas descargables**: subir los archivos a `descargas/` (revisión legal previa).
- [ ] **Videos**: cambiar los enlaces `#herramientas` de las tarjetas de video por el enlace real del video.
- [ ] **Portal de clientes**: el botón «Clientes» hoy lleva a Contacto.

## Formularios y base de datos de contactos

Los tres formularios (contacto, boletín y descarga de plantillas) envían sus datos a la dirección que pongas en `FORM_ENDPOINT`, al inicio de `main.js`. Mientras esté vacío, el sitio funciona en modo demostración: muestra el mensaje de éxito y no guarda nada.

Cada envío incluye: `formulario` (contacto, boletin o descarga), los campos llenados, `documento` (en descargas), `pagina` y `fecha`.

Opciones para guardarlos:

- **Formspree** (lo más rápido): crea un formulario en formspree.io y pega su URL en `FORM_ENDPOINT`.
- **Google Sheets**: un Apps Script publicado como aplicación web que reciba el POST y agregue una fila.
- **CRM (HubSpot, Zoho, Pipedrive)**: usa su URL de formularios o una integración con Zapier/Make.

El aviso de privacidad debe mencionar el uso que se dará a estos datos.
