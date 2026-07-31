import React from 'react';
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { FileNode } from '../../types';
import { TreeNode } from './TreeNode';
import { useIDEStore } from '../../store/useIDEStore';

interface ExplorerTreeProps {
  nodes: FileNode[];
  onContextMenu: (e: React.MouseEvent, node: FileNode) => void;
}

export const ExplorerTree: React.FC<ExplorerTreeProps> = ({ nodes, onContextMenu }) => {
  const { files, setFiles, addToast } = useIDEStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    if (activeId === overId) return;

    const draggedNode = files.find((f) => f.id === activeId);
    const targetNode = files.find((f) => f.id === overId);

    if (!draggedNode || !targetNode) return;

    // Target must be a folder
    if (targetNode.type !== 'folder') return;

    // Prevent dragging folder into its own descendant
    if (draggedNode.type === 'folder') {
      let currParent: string | undefined | null = targetNode.parentId;
      while (currParent) {
        if (currParent === draggedNode.id) {
          addToast({
            type: 'warning',
            title: 'Invalid Move',
            message: 'Cannot move a folder into its own child directory',
          });
          return;
        }
        const parentObj = files.find((f) => f.id === currParent);
        currParent = parentObj ? parentObj.parentId : null;
      }
    }

    // Move file/folder to target folder
    const updatedFiles = files.map((f) => {
      if (f.id === draggedNode.id) {
        const targetPath = `${targetNode.path}/${draggedNode.name}`;
        return {
          ...f,
          parentId: targetNode.id,
          path: targetPath,
        };
      }
      if (f.id === draggedNode.parentId && f.childrenIds) {
        return {
          ...f,
          childrenIds: f.childrenIds.filter((cid) => cid !== draggedNode.id),
        };
      }
      if (f.id === targetNode.id) {
        return {
          ...f,
          childrenIds: [...(f.childrenIds || []), draggedNode.id],
          isOpen: true,
        };
      }
      return f;
    });

    setFiles(updatedFiles);

    addToast({
      type: 'info',
      title: 'Item Moved',
      message: `Moved '${draggedNode.name}' into '${targetNode.name}'`,
    });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex flex-col gap-0.5">
        {nodes.map((node) => (
          <TreeNode key={node.id} node={node} onContextMenu={onContextMenu} />
        ))}
      </div>
    </DndContext>
  );
};
