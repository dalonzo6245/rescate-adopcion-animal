# 🐾 Sistema de Control de Rescate - API RESTful

Servicio web backend y base de datos documental desarrollados para gestionar los ingresos, estados y seguimiento de animales rescatados en un refugio.

**Estudiante:** Darlin Alejandro Alonzo Véliz  
**Asignatura:** Desarrollo de Sistemas Informáticos (Quinto Semestre)  
**Institución:** Universidad Técnica de Manabí (UTM)  

---

## 🚀 Tecnologías Utilizadas
* **Entorno de ejecución:** Node.js
* **Framework Backend:** Express.js
* **Base de Datos:** MongoDB Atlas (Nube)
* **ODM / Modelado de datos:** Mongoose
* **Seguridad y utilidades:** CORS, Dotenv, Nodemon
* **Pruebas de API:** Postman

---

## 📁 Estructura del Proyecto

```text
sistema-control-rescate/
├── backend/
│   ├── src/
│   │   ├── config/db.js                  # Conexión a MongoDB Atlas
│   │   ├── controllers/rescateController.js # Lógica CRUD y códigos HTTP
│   │   ├── models/Rescate.js             # Esquema y validaciones Mongoose
│   │   ├── routes/rescateRoutes.js       # Definición de endpoints REST
│   │   └── app.js                        # Punto de entrada del servidor
│   ├── .env.example                      # Plantilla de variables de entorno
│   └── package.json                      # Dependencias del proyecto
├── db/
│   └── ejemplo_rescate.json              # Estructura de documento JSON de prueba
├── docs/
│   └── endpoints.md                      # Documentación de rutas HTTP
├── frontend/
│   └── index.html                        # Interfaz base del sistema
└── README.md                             # Documentación general
```

---

## ⚙️ Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd sistema-control-rescate/backend
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` dentro de `backend/` basándote en `.env.example`:
   ```env
   PORT=3000
   MONGO_URI=tu_cadena_de_conexion_mongodb_aqui
   ```

4. **Iniciar el servidor en modo desarrollo:**
   ```bash
   npx nodemon src/app.js
   ```
   El servidor quedará escuchando en `http://localhost:3000`.

---

## 🔗 Endpoints de la API REST

| Método | Ruta | Descripción | Código Éxito |
| :--- | :--- | :--- | :--- |
| `GET` | `/rescates` | Lista todos los casos de rescate ordenados por fecha | `200 OK` |
| `GET` | `/rescates/:id` | Obtiene el detalle de un rescate específico por su ID | `200 OK` |
| `POST` | `/rescates` | Registra un nuevo caso de rescate en la base de datos | `201 Created` |
| `PUT` | `/rescates/:id` | Actualiza el estado, urgencia o datos de un rescate | `200 OK` |
| `DELETE` | `/rescates/:id` | Elimina un registro de rescate por su ID | `200 OK` |
