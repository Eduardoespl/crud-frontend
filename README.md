# Gestor de Proyectos y Tareas

En esta aplicación puedes crear proyectos asi como tareas pertenecientes a estos, con prioridad, fecha de vencimiento, edición, eliminación y filtrado por nombre o estado.

## Tecnologías usadas
### Backend
* Node.js
* Express para la API
* Postgress como base de datos
* CORS
* dotenv para variables de entorno

### Frontend
* Vue
* Vite
* Axios
* Javascript y CSS

## Requisitos
* Node.js
* Base de datos creada en postgreSQL (por ejemplo `crud_app`)
* npm

# Ejecución
## Backend
1. Clonar el repositorio  
`git clone https://gitlab.com/Eduardoespl/crud-backend.git`  
`cd crud-backend`
2. Instalar dependencias  
`npm install`
3. Configurar variables de entorno en una archivo .env 
```ini
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=crud_app
PORT=3000
```
4. Crear tablas (ejecutar en postgreSQL)
```sql
CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('pendiente','en progreso','completada') DEFAULT 'pendiente',
  due_date DATE NOT NULL,
  priority ENUM('baja','media','alta') DEFAULT 'media',
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);
```
5. Iniciar el servidor
```bash
npm start
```
La API se ejecutara en `http://localhost:3000`

## Frontend
1. Instalar dependencias
```bash
npm install
```
2. Iniciar el servidor de desarrollo
```bash
npm run dev
```
Por defecto este se ejecutara en `http://localhost:5173`

> Asegurate que el backend este corriendo antes de ejecutar el frontend

## Tiempo invertido
Total aproximado 18 horas