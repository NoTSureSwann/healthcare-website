import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface ZavoraDB extends DBSchema {
  'sync-health-logs': {
    key: number;
    value: {
      id?: number;
      symptoms: string[];
      notes: string;
      timestamp: number;
    };
    indexes: { 'by-timestamp': number };
  };
}

let dbPromise: Promise<IDBPDatabase<ZavoraDB>> | null = null;

if (typeof window !== 'undefined') {
  dbPromise = openDB<ZavoraDB>('zavora-life-db', 1, {
    upgrade(db) {
      const store = db.createObjectStore('sync-health-logs', {
        keyPath: 'id',
        autoIncrement: true,
      });
      store.createIndex('by-timestamp', 'timestamp');
    },
  });
}

export async function saveHealthLogForSync(symptoms: string[], notes: string) {
  if (!dbPromise) return;
  const db = await dbPromise;
  await db.add('sync-health-logs', {
    symptoms,
    notes,
    timestamp: Date.now(),
  });
}

export async function getPendingHealthLogs() {
  if (!dbPromise) return [];
  const db = await dbPromise;
  return db.getAll('sync-health-logs');
}

export async function clearPendingHealthLog(id: number) {
  if (!dbPromise) return;
  const db = await dbPromise;
  await db.delete('sync-health-logs', id);
}
