# Gonzalo Lucero · Portfolio

Portfolio personal de Full Stack Development y AI Engineering. Incluye experiencia actualizada, formación, proyectos, recomendaciones y contacto.

## Contenido

- LegalMove: comparación de contratos con dos agentes de IA.
- TRAMA AI STUDIO: emprendimiento de soluciones digitales y automatizaciones.
- Fleet / LogiExpress y Videogames: proyectos mobile y full stack.
- Experiencia en Adecoagro y Analytics Town.
- Descargas de CV en español e inglés.

## Desarrollo y deploy

Se conserva React y Create React App para mantener la configuración del deploy existente. No se agregan dependencias.

```sh
cd client
npm ci
npm start
npm run build
CI=true npm test -- --watchAll=false
```

En Vercel, conservar `client` como directorio raíz, `npm run build` como comando de compilación y `build` como salida. El proyecto fija Node 24 en `package.json` y el script de build incluye compatibilidad con OpenSSL para webpack 4.

## Contacto

El formulario prepara un email en la aplicación de correo del visitante. No afirma enviar mensajes desde un backend ni depende de credenciales externas. También se puede contactar directamente por email, LinkedIn o TRAMA.

El contenido está en `client/src/PortfolioPage.js`; el diseño responsive y las animaciones están en `client/src/PortfolioPage.css`. Se respetan las preferencias de movimiento reducido.

## Demos navegables
Las demos se publican junto con el portfolio en `/demos/crypto/`, `/demos/videogames/` y `/demos/meli/`.

Su código fuente está en los repositorios Crypto-Web, Videogames-APP y MELI. Para actualizarlas, clonar esos repos junto a este directorio, compilar cada `client` con `PUBLIC_URL=/demos/<nombre> npm run build`, ejecutar `python3 scripts/copy-demos.py` desde la raíz del portfolio y recompilar el portfolio. `public/demos/manifest.json` registra los commits de origen. No editar los bundles generados a mano.
