![PixelZone - API REST](./assets/banner.png)


![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)


# PixelZone – API REST

## Descripción del proyecto

PixelZone es una API REST desarrollada como Proyecto Final
Integrador del curso Back-End Node.js de Talento Tech.

Su objetivo es gestionar un catálogo de productos gamer,
permitiendo consultar, crear y eliminar productos mediante
servicios REST.

El proyecto implementa una arquitectura por capas,
persistencia de datos en Firebase Cloud Firestore,
autenticación mediante JSON Web Token (JWT), manejo de
errores y despliegue en producción a través de Vercel.

## Arquitectura del proyecto

La API REST utiliza una arquitectura por capas que permite
separar las responsabilidades, facilitando el mantenimiento,
la escalabilidad y la organización del código.

```mermaid
graph TD
    A["Cliente / Postman"] --> B["API REST - Express"]
    B --> C["Routes"]
    C -->|Rutas públicas| E["Controllers"]
    C -->|Rutas protegidas| D["Middlewares - JWT"]
    D --> E
    E --> F["Services"]
    F --> G["Models"]
    G --> H[("Firebase Firestore")]
```

## Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| Node.js | Entorno de ejecución de JavaScript del lado del servidor. |
| Express.js | Framework para la construcción de la API REST. |
| Firebase Cloud Firestore | Base de datos NoSQL en la nube. |
| Firebase Admin SDK | Integración del servidor con Firebase. |
| JSON Web Token (JWT) | Autenticación y protección de endpoints. |
| Dotenv | Gestión de variables de entorno. |
| Postman | Pruebas y validación de los endpoints. |
| Git y GitHub | Control de versiones y alojamiento del código fuente. |
| Vercel | Despliegue de la API en producción. |


## Estructura del proyecto

El proyecto se encuentra organizado en carpetas según
las responsabilidades de cada componente, siguiendo
una arquitectura por capas.

```text
PFI-Backend-PixelZone/
├── assets/
│   └── banner.png
├── src/
│   ├── config/
│   │   └── firebase.config.js
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

### Responsabilidades de cada capa

| Carpeta | Responsabilidad |
|---|---|
| config | Configuración y conexión con Firebase. |
| controllers | Procesamiento de solicitudes y respuestas HTTP. |
| middlewares | Validación de tokens JWT y manejo de errores. |
| models | Acceso y persistencia de datos en Firestore. |
| routes | Definición de los endpoints de la API. |
| services | Implementación de la lógica de negocio. |
| utils | Funciones auxiliares y reutilizables. |
| assets | Recursos gráficos de la documentación. |

## Endpoints de la API

### URL base

La API se encuentra desplegada en producción mediante Vercel:

https://pfi-backend-pixel-zone.vercel.app

### Rutas disponibles

| Método | Endpoint | Descripción | Autenticación |
|---|---|---|---|
| GET | `/` | Mensaje de bienvenida a la API. | No |
| GET | `/api/products` | Obtener todos los productos. | No |
| GET | `/api/products/:id` | Obtener un producto por ID. | No |
| POST | `/api/products/create` | Crear un nuevo producto. | Sí (JWT) |
| DELETE | `/api/products/:id` | Eliminar un producto por ID. | Sí (JWT) |
| POST | `/auth/login` | Autenticar al usuario y generar un token JWT. | No |

### Códigos de respuesta HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Solicitud procesada correctamente. |
| 201 | Created | Producto creado correctamente. |
| 400 | Bad Request | Datos de entrada incorrectos. |
| 401 | Unauthorized | Credenciales incorrectas o token requerido. |
| 404 | Not Found | Producto o ruta no encontrada. |
| 500 | Internal Server Error | Error interno del servidor. |


## Autenticación y seguridad

La API implementa autenticación mediante JSON Web Token (JWT)
para proteger las operaciones de creación y eliminación de productos.

### Obtener un token

Para obtener un token de acceso, se debe realizar una solicitud
POST al siguiente endpoint:

`POST /auth/login`

**Body (JSON):**

```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña"
}
```

Si las credenciales son correctas, la API devuelve un código
HTTP 200 y un token JWT.

**Respuesta:**

```json
{
  "token": "token_jwt_generado"
}
```

### Utilizar el token

Para acceder a los endpoints protegidos, se debe incluir
el token obtenido en el encabezado de la solicitud HTTP:

```http
Authorization: Bearer <token>
```

Los endpoints protegidos son:

- `POST /api/products/create`
- `DELETE /api/products/:id`

Las solicitudes que no incluyan un token válido serán rechazadas
por el middleware de autenticación.

Las credenciales de acceso y la clave secreta de JWT se
administran mediante variables de entorno, evitando su
exposición en el código fuente.


### Flujo de autenticación

```mermaid
flowchart LR
    A[Login] --> B[Token JWT]
    B --> C[Endpoint protegido]
    C --> D{Token válido}
    D -->|Sí| E[Acceso autorizado]
    D -->|No| F[Acceso denegado]
```


## Instalación y configuración

### Requisitos previos

- Node.js
- npm
- Git
- Cuenta de Firebase con Cloud Firestore habilitado.
- Postman (opcional, para realizar pruebas).

### 1. Clonar el repositorio

```bash
git clone https://github.com/EdwarPerdomo/PFI-Backend-PixelZone.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd PFI-Backend-PixelZone
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto
con las siguientes variables:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta
AUTH_EMAIL=tu_correo
AUTH_PASSWORD=tu_contraseña
FIREBASE_SERVICE_ACCOUNT=tu_json_de_firebase
```

Las credenciales de Firebase deben obtenerse desde
la configuración de una cuenta de servicio del proyecto.

**Importante:** El archivo `.env` y las credenciales de
Firebase no deben publicarse en el repositorio.

### 5. Ejecutar el proyecto

```bash
npm start
```

Una vez iniciado el servidor, la API estará disponible en:

http://localhost:3000


## Ejemplos de uso de la API

### Consultar todos los productos

`GET /api/products`

Permite obtener el catálogo completo de productos
almacenados en Firebase Cloud Firestore.

### Consultar un producto por ID

`GET /api/products/:id`

Permite obtener la información de un producto específico
mediante su identificador único.

### Crear un producto

`POST /api/products/create`

Requiere autenticación mediante token JWT.

**Body (JSON):**

```json
{
  "title": "Mouse gamer RGB",
  "price": 25000,
  "description": "Mouse gamer con iluminación RGB",
  "category": "Periféricos"
}
```

### Eliminar un producto

`DELETE /api/products/:id`

Requiere autenticación mediante token JWT.

Permite eliminar un producto existente mediante
su identificador único.


## Pruebas y validación

Las pruebas funcionales de la API se realizaron mediante
Postman sobre el ambiente de producción desplegado en Vercel,
verificando la comunicación con Firebase Cloud Firestore,
la autenticación y el funcionamiento de los endpoints.

### Resultados de las pruebas

| Caso de prueba | Código HTTP | Resultado |
|---|---|---|
| Consultar todos los productos | 200 | Exitoso |
| Consultar un producto por ID | 200 | Exitoso |
| Autenticación con credenciales correctas | 200 | Exitoso |
| Autenticación con credenciales incorrectas | 401 | Exitoso |
| Crear un producto con token JWT | 201 | Exitoso |
| Crear un producto sin token | 401 | Exitoso |
| Eliminar un producto con token JWT | 200 | Exitoso |
| Consultar un producto inexistente | 404 | Exitoso |
| Consultar una ruta inexistente | 404 | Exitoso |

### Persistencia de datos

Se verificó el almacenamiento, la consulta y la eliminación
de productos en Firebase Cloud Firestore.

Al finalizar las pruebas, se dejaron almacenados ocho
productos correspondientes al catálogo de PixelZone.


---

## Autor

**Edwar G. Perdomo R.**

Proyecto Final Integrador – Back-End Node.js  
Talento Tech | Buenos Aires | 2026

- GitHub: [EdwarPerdomo](https://github.com/EdwarPerdomo)
- API en producción: [PixelZone API REST](https://pfi-backend-pixel-zone.vercel.app/)
