import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('agenda.db');

export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS tareas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT,
        descripcion TEXT,
        categoria TEXT,
        fecha TEXT,
        prioridad TEXT
      );`
    );
  });
};

export const insertarTarea = (titulo, descripcion, categoria, fecha, prioridad) => {
  db.transaction(tx => {
    tx.executeSql(
      `INSERT INTO tareas (titulo, descripcion, categoria, fecha, prioridad)
       VALUES (?, ?, ?, ?, ?);`,
      [titulo, descripcion, categoria, fecha, prioridad]
    );
  });
};

export const obtenerTareas = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM tareas ORDER BY fecha;',
      [],
      (_, result) => callback(result.rows._array)
    );
  });
};

export const borrarTarea = (id) => {
  db.transaction(tx => {
    tx.executeSql('DELETE FROM tareas WHERE id = ?;', [id]);
  });
};