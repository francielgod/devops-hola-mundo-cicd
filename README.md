# Hola Mundo DevOps — Ciclo Completo CI/CD

Aplicación web desarrollada en **Node.js + Express**, contenerizada con **Docker**, publicada automáticamente en **Docker Hub** mediante **GitHub Actions** y desplegada en producción en **Render**.

## Enlaces del Proyecto

- **Aplicación en Producción (Render):** https://devops-hola-mundo-aalx.onrender.com
- **Repositorio de Código (GitHub):** https://github.com/francielgod/devops-hola-mundo-cicd
- **Imagen Contenerizada (Docker Hub):** https://hub.docker.com/r/francielbeltre/devops-hola-mundo

## Estructura del Proyecto

- `.github/workflows/deploy.yml`: flujo de integración y entrega continua (CI/CD) con GitHub Actions.
- `.gitignore`: exclusión de dependencias locales (`node_modules/`), registros y variables sensibles.
- `Dockerfile`: definición de la imagen basada en `node:22-alpine` ejecutada con el usuario sin privilegios `node`.
- `package.json`: metadatos y dependencias de la aplicación (`express`).
- `server.js`: servidor HTTP con vista principal en HTML, API JSON y endpoint de salud.
- `README.md`: documentación técnica y guía de ejecución del proyecto.

## Endpoints Disponibles

| Ruta | Método | Descripción |
| :--- | :--- | :--- |
| `/` | `GET` | Renderiza la interfaz web principal en HTML con la versión activa del servicio. |
| `/api` | `GET` | Devuelve una respuesta JSON con el mensaje, la versión y la marca de tiempo ISO. |
| `/health` | `GET` | Endpoint de verificación de estado (`{"status": "ok"}`) para monitoreo. |

## Requisitos Previos

- **Node.js** v20 o superior (para ejecución local sin contenedor)
- **Docker** / Docker Desktop (para construir y ejecutar la imagen)
- Cuentas en **GitHub**, **Docker Hub** y **Render** (para replicar el flujo CI/CD)

## Ejecución Local

### Opción 1: Con Node.js

```bash
git clone [https://github.com/francielgod/devops-hola-mundo-cicd.git](https://github.com/francielgod/devops-hola-mundo-cicd.git)
cd devops-hola-mundo-cicd
npm install
npm start
```

Abre en tu navegador: `http://localhost:3000`

### Opción 2: Descargando la imagen desde Docker Hub

```bash
docker pull francielbeltre/devops-hola-mundo:latest
docker run --rm -p 3000:3000 francielbeltre/devops-hola-mundo:latest
```

### Opción 3: Construyendo la imagen localmente con Docker

```bash
docker build -t francielbeltre/devops-hola-mundo:latest .
docker run --rm -p 3000:3000 francielbeltre/devops-hola-mundo:latest
```

## Variables de Entorno

| Variable | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `PORT` | `3000` | Puerto HTTP en el que escucha el servidor Express. |
| `APP_VERSION` | `1.0.0` | Versión mostrada tanto en la vista HTML como en `/api`. |
| `NODE_ENV` | `production` | Entorno de ejecución configurado dentro del contenedor. |

## Automatización CI/CD (GitHub Actions)

Cada `push` a la rama `main` dispara automáticamente el flujo definido en `.github/workflows/deploy.yml`:

1. **Checkout del código** del repositorio mediante `actions/checkout@v4`.
2. **Construcción con Buildx** a partir del `Dockerfile`.
3. **Publicación en Docker Hub** bajo las etiquetas `:latest` y `:${{ github.sha }}`.
4. **Despliegue continuo en Render** invocando la API oficial mediante `POST /v1/services/{RENDER_SERVICE_ID}/deploys`.

### Secrets requeridos en GitHub

Para replicar el pipeline en un repositorio propio, configura en **Settings > Secrets and variables > Actions**:

- `DOCKERHUB_USERNAME`: usuario de Docker Hub (`francielbeltre`).
- `DOCKERHUB_TOKEN`: Personal Access Token con permisos `Read, Write, Delete`.
- `RENDER_API_KEY`: clave de API generada en Render.
- `RENDER_SERVICE_ID`: identificador del servicio web en Render (`srv-...`).

## Autor

**Franciel Antonio Beltré Rodríguez**