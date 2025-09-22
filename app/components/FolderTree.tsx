"use client";

import FolderItem from "@/components/FolderItem";
import { IFolderNode } from "@/types/folder";

export interface IFolderTreeProps {
 roots: IFolderNode[];
 selectedId: number | null;
 onSelect: (id: number | null) => void;
}

export default function FolderTree({
 roots = [],
 selectedId,
 onSelect,
}: IFolderTreeProps) {
 if (!roots.length) {
  return <div className='text-gray-500 text-sm italic'>No folders</div>;
 }

 return (
  <ul className='list-none p-2 text-sm'>
   {roots.map((node) => (
    <FolderItem
     key={node.id}
     node={node}
     level={0}
     selectedId={selectedId}
     onSelect={onSelect}
    />
   ))}
  </ul>
 );
}
