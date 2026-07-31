import { FileNode } from '../../types';

export class VirtualFilesystemSync {
  private rootDir = '/workspace';

  public prepareFilesystemMap(files: FileNode[]): Record<string, string> {
    const map: Record<string, string> = {};

    const processNode = (node: FileNode, currentPath: string) => {
      const fullPath = `${currentPath}/${node.name}`;
      if (node.type === 'file') {
        map[fullPath] = node.content || '';
      } else if (node.childrenIds && node.childrenIds.length > 0) {
        for (const childId of node.childrenIds) {
          const child = files.find((f) => f.id === childId);
          if (child) {
            processNode(child, fullPath);
          }
        }
      }
    };

    const rootNodes = files.filter((f) => !f.parentId);
    for (const rootNode of rootNodes) {
      processNode(rootNode, this.rootDir);
    }

    return map;
  }
}

export const virtualFilesystemSync = new VirtualFilesystemSync();
