import { databases } from "./config";
import type { Mark } from "./marks";
import type { Stroke } from "./Ink";

function collection<T>(databaseName: string, storeName: string) {
  let opening: Promise<IDBDatabase> | undefined;
  function database() {
    return (opening ??= new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open(databaseName, 1);
      req.onupgradeneeded = () =>
        req.result.createObjectStore(storeName, { keyPath: "id" });
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => {
          db.close();
          opening = undefined;
        };
        resolve(db);
      };
      req.onerror = () => {
        opening = undefined;
        reject(req.error);
      };
    }));
  }
  return {
    async all(): Promise<T[]> {
      const db = await database();
      return new Promise((resolve, reject) => {
        const req = db.transaction(storeName).objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    },
    async update(add: T[], remove: string[]) {
      const db = await database();
      return new Promise<void>((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite"),
          store = tx.objectStore(storeName);
        for (const record of add) store.put(record);
        for (const id of remove) store.delete(id);
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
        tx.onerror = () => reject(tx.error);
      });
    },
  };
}
const textMarks = collection<Mark>(
  databases.marks.name,
  databases.marks.store,
);
export const ink = collection<Stroke>(
  databases.ink.name,
  databases.ink.store,
);
export const readMarks = textMarks.all;
export const writeMark = (mark: Mark, remove = false) =>
  textMarks.update(remove ? [] : [mark], remove ? [mark.id] : []);
