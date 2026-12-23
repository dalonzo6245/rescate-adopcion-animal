# Documentación de Endpoints - API Rescates

## Base URL
`http://localhost:3000`

## Rutas Disponibles
1. **GET `/rescates`**: Devuelve un arreglo JSON con todos los rescates registrados.
2. **GET `/rescates/:id`**: Devuelve un objeto JSON con el rescate correspondiente al `id` enviado.
3. **POST `/rescates`**: Crea un nuevo documento en la colección `rescates`.
   - **Campos obligatorios:** `titulo`, `descripcion`, `categoria` (`Perro`, `Gato`, `Silvestre`), `urgencia` (`Alta`, `Media`, `Baja`).
   - **Campo opcional:** `estado` (`Rescatado`, `En Tratamiento`, `En Adopción`, `Adoptado` - por defecto `Rescatado`).
4. **PUT `/rescates/:id`**: Actualiza los campos enviados de un rescate existente.
5. **DELETE `/rescates/:id`**: Elimina permanentemente el registro indicado por su `id`.
