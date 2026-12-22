# Titicaca Tours

Sistema de reservas turísticas en Puno, con aplicación web, aplicación móvil y una API compartida con base de datos MySQL.

## Funciones

- Registrar reservas de tours.
- Ver la lista de reservas y un panel de resumen.
- Eliminar reservas desde la web.
- La app móvil actualiza los datos cada 10 segundos.

## Tecnologías

| Parte | Carpeta | Tecnología |
|---|---|---|
| API | `api-titikaka_tours` | Node.js y MySQL |
| Web | `frontend-titikaka` | React y Vite |
| Móvil | `movil-titikaka` | React Native y Expo |

## Requisitos

- Node.js
- MySQL
- Expo Go en el celular (para la app móvil)

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/MAAS-ai/Titikaka-turismo.git
cd Titikaka-turismo
```

### 1. API

Crear el archivo `api-titikaka_tours/.env`:

```
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=nombre_de_tu_base
DB_PORT=3306
```

La base de datos y sus tablas deben estar creadas antes de iniciar.

```bash
cd api-titikaka_tours
npm install
npm run dev
```

### 2. Web

En otra terminal:

```bash
cd frontend-titikaka
npm install
npm run dev
```

Abrir `http://localhost:5173`.

### 3. Móvil

En otra terminal:

```bash
cd movil-titikaka
npm install
npx expo start
```

En `services/api.js`, la dirección de la API debe usar la IP de la computadora (no `localhost`). El celular y la computadora deben estar en la misma red.

## Rutas de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/tours` | Lista los tours |
| GET | `/api/reservas` | Lista las reservas |
| POST | `/api/reservas` | Registra una reserva |
| DELETE | `/api/reservas/:id` | Elimina una reserva |

## Autor

Mohamet Arteaga
