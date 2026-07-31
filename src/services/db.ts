import Dexie, { Table } from 'dexie';
import { EditorSettings, FileNode, ThemeId } from '../types';

export interface StoredFile {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  content?: string;
  parentId?: string | null;
  childrenIds?: string[];
  isOpen?: boolean;
  isPinned?: boolean;
  language?: string;
  updatedAt: number;
}

export interface StoredPreference {
  key: string;
  value: any;
}

class PyLiteDatabase extends Dexie {
  files!: Table<StoredFile, string>;
  preferences!: Table<StoredPreference, string>;

  constructor() {
    super('PyLiteIDEDB');
    this.version(1).stores({
      files: 'id, path, type, parentId',
      preferences: 'key',
    });
  }
}

export const db = new PyLiteDatabase();

export async function saveFileToDB(file: FileNode): Promise<void> {
  try {
    await db.files.put({
      id: file.id,
      name: file.name,
      path: file.path,
      type: file.type,
      content: file.content,
      parentId: file.parentId,
      childrenIds: file.childrenIds,
      isOpen: file.isOpen,
      isPinned: file.isPinned,
      language: file.language,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.warn('Failed to save file to IndexedDB:', err);
  }
}

export async function saveAllFilesToDB(files: FileNode[]): Promise<void> {
  try {
    const storedFiles: StoredFile[] = files.map((file) => ({
      id: file.id,
      name: file.name,
      path: file.path,
      type: file.type,
      content: file.content,
      parentId: file.parentId,
      childrenIds: file.childrenIds,
      isOpen: file.isOpen,
      isPinned: file.isPinned,
      language: file.language,
      updatedAt: Date.now(),
    }));
    await db.files.bulkPut(storedFiles);
  } catch (err) {
    console.warn('Failed to bulk save files to IndexedDB:', err);
  }
}

export async function loadFilesFromDB(): Promise<FileNode[] | null> {
  try {
    const stored = await db.files.toArray();
    if (!stored || stored.length === 0) return null;
    return stored.map((s) => ({
      id: s.id,
      name: s.name,
      path: s.path,
      type: s.type,
      content: s.content,
      parentId: s.parentId,
      childrenIds: s.childrenIds,
      isOpen: s.isOpen,
      isPinned: s.isPinned,
      language: s.language,
    }));
  } catch (err) {
    console.warn('Failed to load files from IndexedDB:', err);
    return null;
  }
}

export async function deleteFileFromDB(fileId: string): Promise<void> {
  try {
    await db.files.delete(fileId);
  } catch (err) {
    console.warn('Failed to delete file from IndexedDB:', err);
  }
}

export async function saveSettingToDB(key: string, value: any): Promise<void> {
  try {
    await db.preferences.put({ key, value });
  } catch (err) {
    console.warn('Failed to save preference to IndexedDB:', err);
  }
}

export async function getSettingFromDB<T>(key: string, defaultValue: T): Promise<T> {
  try {
    const item = await db.preferences.get(key);
    if (item) return item.value as T;
  } catch (err) {
    console.warn('Failed to get preference from IndexedDB:', err);
  }
  return defaultValue;
}
