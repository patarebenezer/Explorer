"use client";
import { useState } from "react";
import { IFolderNode } from "@/types/folder";

export interface IFolderItemProps {
 node: IFolderNode;
 level: number;
 selectedId: number | null;
 onSelect: (id: number | null) => void;
}

export default function FolderItem({
 node,
 level,
 selectedId,
 onSelect,
}: IFolderItemProps) {
 const [open, setOpen] = useState(false);
 const hasChildren = node.children && node.children.length > 0;

 return (
  <li>
   <div
    className={`flex items-center cursor-pointer p-1 rounded ${
     selectedId === node.id ? "bg-blue-100" : ""
    }`}
    style={{ marginLeft: level * 12 }}
    onClick={(e) => {
     e.stopPropagation();
     onSelect(node.id);
    }}
    onDoubleClick={(e) => {
     e.stopPropagation();
     if (hasChildren) setOpen((v) => !v);
    }}
   >
    <div
     className='w-4 text-center'
     onClick={(e) => {
      e.stopPropagation();
      if (hasChildren) setOpen((v) => !v);
     }}
    >
     {hasChildren ? (open ? "▾" : "▸") : "•"}
    </div>
    <span className='ml-2'>{node.name}</span>
   </div>

   {hasChildren && open && (
    <ul className='list-none p-0'>
     {node.children!.map((child) => (
      <FolderItem
       key={child.id}
       node={child}
       level={level + 1}
       selectedId={selectedId}
       onSelect={onSelect}
      />
     ))}
    </ul>
   )}
  </li>
 );
}
