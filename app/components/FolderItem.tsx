// app/components/FolderItem.tsx
"use client";
import React, { useState } from "react";

type Node = {
 id: number;
 name: string;
 children?: Node[];
};

export default function FolderItem({
 node,
 level,
 selectedId,
 onSelect,
}: {
 node: Node;
 level: number;
 selectedId: number | null;
 onSelect: (id: number | null) => void;
}) {
 const [open, setOpen] = useState(false);
 const hasChildren = node.children && node.children.length > 0;

 return (
  <li>
   <div
    className={`flex items-center px-2 py-1 rounded cursor-pointer transition-colors ${
     selectedId === node.id ? "bg-blue-100 text-blue-800" : "hover:bg-gray-100"
    }`}
    style={{ marginLeft: level * 12 }}
    onClick={(e) => {
     e.stopPropagation();
     onSelect(node.id);
    }}
    onDoubleClick={(e) => {
     e.stopPropagation();
     setOpen((v) => !v);
    }}
   >
    {/* Toggle arrow */}
    <div
     className={`w-5 text-center ${
      hasChildren ? "cursor-pointer" : "cursor-default"
     }`}
     onClick={(e) => {
      e.stopPropagation();
      if (hasChildren) setOpen((v) => !v);
     }}
    >
     {hasChildren ? (open ? "▾" : "▸") : "•"}
    </div>

    {/* Folder name */}
    <div className='ml-2 text-sm'>{node.name}</div>
   </div>

   {/* Render children recursively */}
   {hasChildren && open && (
    <ul className='list-none pl-0'>
     {node.children!.map((c) => (
      <FolderItem
       key={c.id}
       node={c}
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
