import * as SQLite from 'expo-sqlite';

let db = null;

export async function initDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('tasks.db');
  }
  await db.execAsync(
    'CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, completed INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);'
  );
}

export async function loadTasks(keyword = '') {
  await initDb();
  const q = keyword.trim();
  if (q.length > 0) {
    return await db.getAllAsync(
      'SELECT id, title, completed, created_at FROM tasks WHERE title LIKE ? ORDER BY id DESC',
      ['%' + q + '%']
    );
  }
  return await db.getAllAsync(
    'SELECT id, title, completed, created_at FROM tasks ORDER BY id DESC'
  );
}

export async function insertTask(title) {
  await initDb();
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const createdAt = `${day}/${month}/${year} ${hours}:${minutes}`;

  await db.runAsync(
    'INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)',
    [title, createdAt]
  );
}

export async function updateTask(id, title) {
  await initDb();
  await db.runAsync('UPDATE tasks SET title = ? WHERE id = ?', [title, id]);
}

export async function toggleTask(id, currentCompleted) {
  await initDb();
  const next = currentCompleted ? 0 : 1;
  await db.runAsync('UPDATE tasks SET completed = ? WHERE id = ?', [next, id]);
}

export async function deleteTask(id) {
  await initDb();
  await db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
}
