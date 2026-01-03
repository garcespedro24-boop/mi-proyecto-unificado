<<<<<<< HEAD
Notes App (Full Stack) - Ensolvers Challenge

Aplicación web para crear, editar, archivar y categorizar notas.

Este proyecto es una aplicación de pila completa (full-stack) que permite a los usuarios crear notas, asignarles categorías y filtrarlas. Está dividido en un frontend desarrollado en React y un backend utilizando Node.js con Express, Sequelize y SQLite.

Estructura del Proyecto
Backend

Node.js (recomendado: v18+)

Express: Framework para crear la API REST.

Sequelize ORM: ORM para interactuar con la base de datos SQLite.

SQLite: Base de datos relacional para persistir las notas y categorías.

Frontend

React (utilizando Create React App)

Axios: Librería para realizar solicitudes HTTP.

Instrucciones de Instalación y Ejecución
Requisitos Previos

Node.js (versión 18 o superior)

npm o yarn para gestionar las dependencias.

Instalación

Clona este repositorio:

git clone https://github.com/tu-usuario/ENSOLVERS-NOTAS.git


Navega a la carpeta del proyecto:

cd ENSOLVERS-NOTAS


Instalar dependencias del Backend:
Navega al directorio backend e instala las dependencias:

cd backend
npm install


Instalar dependencias del Frontend:
Regresa al directorio raíz y navega a la carpeta frontend:

cd frontend
npm install

Ejecución

Para ejecutar la aplicación de forma local, sigue estos pasos:

Levantar el Backend:

En la carpeta backend, ejecuta el siguiente comando para iniciar el servidor:

npm start


Esto iniciará el servidor backend en http://localhost:3000.

Levantar el Frontend:

En la carpeta frontend, ejecuta el siguiente comando para iniciar la aplicación React:

npm start


Esto iniciará el servidor frontend en http://localhost:3001.

Accede a la aplicación:

Abre tu navegador y visita http://localhost:3001 para interactuar con la aplicación.

Ejecución Automática con Script (opcional)

Para facilitar la ejecución del proyecto, se incluye un script run.sh que instala las dependencias y levanta tanto el frontend como el backend en un solo comando.

Ejecutar script run.sh:

En la raíz del proyecto, asegúrate de que el script tenga permisos de ejecución:

chmod +x run.sh


Luego ejecuta el script:

./run.sh


El script instalará las dependencias y levantará tanto el backend como el frontend automáticamente.

Funcionalidades
Backend

API RESTful para gestionar notas y categorías.

CRUD de notas: crear, editar, eliminar, archivar y desarchivar.

Categorías: asociar múltiples categorías a las notas.

Base de datos SQLite para persistir los datos.

Frontend

Interfaz en React con funcionalidades para:

Crear, editar y eliminar notas.

Ver notas activas y archivadas.

Filtrar notas por categorías.

Asignar categorías a las notas.

Puntos Extra (Opcionales)

Desplegar la aplicación en una plataforma como Heroku o Vercel.

Implementar login de usuario para gestionar la autenticación y autorización de acceso a las notas.

Optimizar la aplicación para producción utilizando herramientas como Webpack.

Estructura del Proyecto
ENSOLVERS-NOTAS/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── src/
│   ├── package.json
│   └── run.sh
│
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── .env

Notas de Implementación

Backend: La API RESTful se implementa en Node.js utilizando Express y Sequelize. La base de datos utilizada es SQLite. Las rutas incluyen operaciones CRUD para las notas y las categorías.

Frontend: El frontend está construido con React y se comunica con el backend a través de Axios. La aplicación permite a los usuarios gestionar notas y categorías con una interfaz intuitiva.

Despliegue (Opcional)
Despliegue en Heroku

Si deseas desplegar la aplicación en Heroku, sigue los siguientes pasos:

Crea una cuenta en Heroku: Si aún no tienes una cuenta, regístrate en Heroku
.

Instala la CLI de Heroku: Si aún no tienes la CLI, descárgala e instálala
.

Despliega el proyecto:

Asegúrate de que tu repositorio esté actualizado.

Inicia sesión en Heroku CLI:

heroku login


Crea una aplicación en Heroku:

heroku create


Agrega el remoto de Heroku:

git remote add heroku https://git.heroku.com/tu-app.git


Realiza el push del código:

git push heroku master


Heroku gestionará el despliegue y asignará una URL para acceder a la aplicación en línea
=======
# ENSOLVERS-
DESAFIO DE ENSOLVERS
>>>>>>> b394bf9ebf463e1e780c0e67bc4da43e296b0180
