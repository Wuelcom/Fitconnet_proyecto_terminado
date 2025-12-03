# Base de Datos — FitConnet

Copia y pega este script en tu MySQL para crear la base de datos y tablas compatibles con el proyecto.

```sql
-- Crear base de datos y seleccionar
CREATE DATABASE IF NOT EXISTS fitconnet
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_0900_ai_ci;
USE fitconnet;

-- Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  genero VARCHAR(20) NULL,
  peso INT NULL,
  altura INT NULL,
  edad INT NULL,
  horas_dormir INT NULL,
  vasos_agua INT NULL,
  rol ENUM('admin','usuario') DEFAULT 'usuario',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Publicaciones
CREATE TABLE IF NOT EXISTS publicaciones (
  id_publicacion INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  contenido TEXT NOT NULL,
  imagen_url VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_pub_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Comentarios
CREATE TABLE IF NOT EXISTS comentarios (
  id_comentario INT AUTO_INCREMENT PRIMARY KEY,
  id_publicacion INT NOT NULL,
  id_usuario INT NOT NULL,
  contenido TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_com_pub FOREIGN KEY (id_publicacion)
    REFERENCES publicaciones(id_publicacion) ON DELETE CASCADE,
  CONSTRAINT fk_com_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Reacciones (likes)
CREATE TABLE IF NOT EXISTS reacciones (
  id_usuario INT NOT NULL,
  id_publicacion INT NOT NULL,
  tipo ENUM('like') DEFAULT 'like',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario, id_publicacion),
  CONSTRAINT fk_reac_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
  CONSTRAINT fk_reac_pub FOREIGN KEY (id_publicacion)
    REFERENCES publicaciones(id_publicacion) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Intentos de login (auditoría)
CREATE TABLE IF NOT EXISTS login_intentos (
  id_intento INT AUTO_INCREMENT PRIMARY KEY,
  correo VARCHAR(150) NULL,
  id_usuario INT NULL,
  exito TINYINT(1) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_login_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario) ON DELETE SET NULL
) ENGINE=InnoDB;
```

Notas:
- El nombre de la base de datos es `fitconnet`, coincide con la variable `DB_NAME` usada por el backend.
- El correo se almacena en la columna `correo` con índice único.
- Las contraseñas se guardan en `password_hash` (BCrypt).
- Las claves foráneas usan `ON DELETE CASCADE` para mantener integridad referencial.
