# Horizonte: guía de publicación

Fuente de datos gratuita: **Twelve Data** (plan Basic: 800 llamadas al día, 8 por minuto, acciones de EE. UU. y criptomonedas).

## 1. Conseguir la clave (2 min)
1. Crea una cuenta gratis en https://twelvedata.com
2. En el panel, copia tu **API key**.

## 2. Subir el proyecto
1. Crea una cuenta en https://github.com y un repositorio nuevo (por ejemplo `horizonte`).
2. Pulsa **Add file → Upload files** y sube el contenido de esta carpeta (`public`, `netlify`, `netlify.toml`).
3. En https://netlify.com elige **Add new site → Import an existing project**, conecta GitHub y selecciona el repositorio. No cambies nada en la configuración.

## 3. Poner la clave
En Netlify: **Site configuration → Environment variables → Add a variable**
- Nombre: `TWELVEDATA_KEY`
- Valor: tu clave

Luego, en **Deploys → Trigger deploy**, vuelve a publicar. La clave queda en el servidor y nunca se ve en la página.

## 4. Tu dominio
1. Compra el dominio (Namecheap, Porkbun, GoDaddy…).
2. En Netlify: **Domain management → Add a domain** y sigue los pasos para apuntar los DNS. El certificado HTTPS es automático.

## Cómo funciona
- `public/index.html` es la página. Pide los precios a `/api/series`.
- `netlify/functions/series.js` consulta Twelve Data y guarda cada respuesta 6 horas, para no gastar el límite diario.
- Si la fuente falla, la página muestra datos simulados y lo avisa.

## Cambiar activos
Edita en `index.html` la lista `A` (nombre y símbolo), `SYM`, y en `series.js` la lista `ALLOWED`.

## Antes de abrir al público
- Revisa los términos de Twelve Data: el plan gratuito puede estar pensado para uso personal, y mostrar datos a terceros puede requerir un plan de pago (desde 29 USD/mes).
- Las explicaciones de las subidas y caídas enlazan a una búsqueda de noticias de esas fechas. Para texto automático necesitarías una API de noticias (por ejemplo Finnhub).
- La proyección es estadística y la página no da asesoría financiera.
