import fs from 'fs/promises';
import path from 'path';

const dbPath = path.resolve('data/db.json');

export async function readDB() {
  try {
    const data = await fs.readFile(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If db.json doesn't exist yet, initialize it with the baseline collections
    const initialSchema = { users: [], tasks: [] };
    await fs.writeFile(dbPath, JSON.stringify(initialSchema, null, 2));
    return initialSchema;
  }
}

export async function writeDB(data) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
}