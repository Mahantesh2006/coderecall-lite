/**
 * Lightweight Dexie.js compatible IndexedDB wrapper for WebExtensions.
 * Provides zero-dependency Dexie API methods (version, stores, add, bulkAdd, update, count, toArray, where, equals, belowOrEqual, reverse, clear).
 */

class Table {
  constructor(db, tableName, schemaStr) {
    this.db = db;
    this.name = tableName;
    this.schemaStr = schemaStr;
    const parts = schemaStr.split(',').map(s => s.trim());
    this.primaryKey = parts[0] || '++id';
    this.isAutoInc = this.primaryKey.startsWith('++');
    this.keyPath = this.primaryKey.replace('++', '');
    this.indices = parts.slice(1);
  }

  async _getStore(mode = 'readonly') {
    const idb = await this.db._open();
    const tx = idb.transaction(this.name, mode);
    return tx.objectStore(this.name);
  }

  async count() {
    const store = await this._getStore('readonly');
    return new Promise((resolve, reject) => {
      const req = store.count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async add(item) {
    const store = await this._getStore('readwrite');
    return new Promise((resolve, reject) => {
      const record = { ...item };
      if (this.isAutoInc && (record[this.keyPath] === undefined || record[this.keyPath] === null)) {
        delete record[this.keyPath];
      }
      const req = store.add(record);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async bulkAdd(items) {
    const results = [];
    for (const item of items) {
      const res = await this.add(item);
      results.push(res);
    }
    return results;
  }

  async update(id, changes) {
    const store = await this._getStore('readwrite');
    return new Promise((resolve, reject) => {
      const getReq = store.get(id);
      getReq.onsuccess = () => {
        const existing = getReq.result;
        if (!existing) {
          return resolve(0);
        }
        const updated = { ...existing, ...changes };
        const putReq = store.put(updated);
        putReq.onsuccess = () => resolve(1);
        putReq.onerror = () => reject(putReq.error);
      };
      getReq.onerror = () => reject(getReq.error);
    });
  }

  async clear() {
    const store = await this._getStore('readwrite');
    return new Promise((resolve, reject) => {
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async toArray() {
    const store = await this._getStore('readonly');
    return new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  reverse() {
    const self = this;
    return {
      async toArray() {
        const arr = await self.toArray();
        return arr.reverse();
      }
    };
  }

  where(indexName) {
    const self = this;
    return {
      equals(val) {
        return {
          async first() {
            const arr = await self.toArray();
            return arr.find(item => String(item[indexName]) === String(val)) || null;
          },
          async toArray() {
            const arr = await self.toArray();
            return arr.filter(item => String(item[indexName]) === String(val));
          }
        };
      },
      belowOrEqual(val) {
        return {
          async toArray() {
            const arr = await self.toArray();
            const targetDate = new Date(val);
            return arr.filter(item => {
              if (!item[indexName]) return false;
              return new Date(item[indexName]) <= targetDate;
            });
          }
        };
      }
    };
  }
}

export default class Dexie {
  constructor(dbName) {
    this.dbName = dbName;
    this._version = 1;
    this.schemas = {};
    this._db = null;
  }

  version(ver) {
    this._version = ver;
    return {
      stores: (schemaObj) => {
        this.schemas = schemaObj;
        for (const [tableName, schemaStr] of Object.entries(schemaObj)) {
          this[tableName] = new Table(this, tableName, schemaStr);
        }
        return this;
      }
    };
  }

  async _open() {
    if (this._db) return this._db;
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this._version);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        for (const [tableName, schemaStr] of Object.entries(this.schemas)) {
          if (!db.objectStoreNames.contains(tableName)) {
            const table = new Table(this, tableName, schemaStr);
            const options = table.isAutoInc ? { keyPath: table.keyPath, autoIncrement: true } : { keyPath: table.keyPath };
            const store = db.createObjectStore(tableName, options);
            table.indices.forEach(idx => {
              store.createIndex(idx, idx, { unique: false });
            });
          }
        }
      };
      request.onsuccess = (event) => {
        this._db = event.target.result;
        resolve(this._db);
      };
      request.onerror = (event) => {
        reject(event.target.error);
      };
    });
  }
}
