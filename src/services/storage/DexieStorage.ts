import { db, StoredFile } from '../db';
import { FileNode } from '../../types';

export interface IDexieStorageService {
  saveProject(projectName: string, files: FileNode[]): Promise<void>;
  loadProject(projectName: string): Promise<FileNode[] | null>;
  saveFile(file: FileNode): Promise<void>;
  loadFile(fileId: string): Promise<FileNode | null>;
  deleteFile(fileId: string): Promise<void>;
  renameFile(fileId: string, newName: string): Promise<void>;
  listFiles(): Promise<FileNode[]>;
}

export class DexieStorageService implements IDexieStorageService {
  async saveProject(projectName: string, files: FileNode[]): Promise<void> {
    try {
      const storedFiles: StoredFile[] = files.map((f) => ({
        id: f.id,
        name: f.name,
        path: f.path,
        type: f.type,
        content: f.content,
        parentId: f.parentId,
        childrenIds: f.childrenIds,
        isOpen: f.isOpen,
        isPinned: f.isPinned,
        language: f.language,
        updatedAt: Date.now(),
      }));
      await db.files.bulkPut(storedFiles);
      await db.preferences.put({ key: 'currentProject', value: projectName });
    } catch (err) {
      console.warn('[DexieStorage] Error saving project:', err);
    }
  }

  async loadProject(projectName: string): Promise<FileNode[] | null> {
    try {
      const all = await db.files.toArray();
      if (!all || all.length === 0) return null;
      return all.map((s) => ({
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
      console.warn('[DexieStorage] Error loading project:', err);
      return null;
    }
  }

  async saveFile(file: FileNode): Promise<void> {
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
      console.warn('[DexieStorage] Error saving file:', err);
    }
  }

  async loadFile(fileId: string): Promise<FileNode | null> {
    try {
      const s = await db.files.get(fileId);
      if (!s) return null;
      return {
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
      };
    } catch (err) {
      console.warn('[DexieStorage] Error loading file:', err);
      return null;
    }
  }

  async deleteFile(fileId: string): Promise<void> {
    try {
      await db.files.delete(fileId);
    } catch (err) {
      console.warn('[DexieStorage] Error deleting file:', err);
    }
  }

  async renameFile(fileId: string, newName: string): Promise<void> {
    try {
      const file = await db.files.get(fileId);
      if (file) {
        file.name = newName;
        file.updatedAt = Date.now();
        await db.files.put(file);
      }
    } catch (err) {
      console.warn('[DexieStorage] Error renaming file:', err);
    }
  }

  async listFiles(): Promise<FileNode[]> {
    try {
      const all = await db.files.toArray();
      return all.map((s) => ({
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
      console.warn('[DexieStorage] Error listing files:', err);
      return [];
    }
  }
}

export const dexieStorage = new DexieStorageService();
