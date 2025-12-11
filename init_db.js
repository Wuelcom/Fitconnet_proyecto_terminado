import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDb() {
  console.log('Iniciando configuración de la base de datos...');
  
  const connectionConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: Number(process.env.DB_PORT || 3306),
    multipleStatements: true // Importante para ejecutar el script SQL completo
  };

  let connection;

  try {
    // 1. Conectar sin seleccionar base de datos
    connection = await mysql.createConnection(connectionConfig);
    console.log('Conexión establecida con MySQL.');

    // 2. Leer el archivo SQL
    const sqlPath = path.join(__dirname, 'server', 'sql', 'fitconnect_schema.sql');
    if (!fs.existsSync(sqlPath)) {
      console.error(`Error: No se encontró el archivo SQL en ${sqlPath}`);
      return;
    }
    
    const sqlScript = fs.readFileSync(sqlPath, 'utf8');
    console.log(`Archivo SQL leído (${sqlScript.length} caracteres).`);

    // 3. Ejecutar el script
    console.log('Ejecutando script SQL...');
    await connection.query(sqlScript);
    console.log('Base de datos y tablas creadas exitosamente.');

  } catch (err) {
    console.error('Error durante la inicialización de la base de datos:', err);
  } finally {
    if (connection) {
      await connection.end();
      console.log('Conexión cerrada.');
    }
  }
}

initDb();
