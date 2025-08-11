import { injectable } from "inversify";

interface StoreConfig {
  info: {
    name: string;
    version: string;
    description: string;
  };
}

@injectable()
class StoreManager<T extends StoreConfig> {
  private store: Map<keyof T, T[keyof T]>;
  constructor() {
    this.store = new Map();
  }

  /** 获取存储值 */
  get<K extends keyof T>(key: K): T[K] | undefined {
    if (!this.store.has(key)) {
      console.warn(`StoreManager: Key "${String(key)}" does not exist.`);
      return undefined;
    }
    return this.store.get(key) as T[K];
  }

  /** 设置存储值 */
  set<K extends keyof T>(key: K, value: T[K]): void {
    this.store.set(key, value);
  }

  /** 删除存储项 */
  delete(key: keyof T): void {
    this.store.delete(key);
  }

  /** 检查是否存在 */
  has(key: keyof T): boolean {
    return this.store.has(key);
  }

  /** 清空所有存储 */
  clear(): void {
    this.store.clear();
  }
}

// export const storeManager = new StoreManager();

export default StoreManager;
