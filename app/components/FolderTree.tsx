// app/components/FolderTree.tsx
"use client";
import React from "react";
import FolderItem from "./FolderItem";

type Node = {
 id: number;
 name: string;
 children?: Node[];
};

export default function FolderTree({
 roots,
 selectedId,
 onSelect,
}: {
 roots: Node[];
 selectedId: number | null;
 onSelect: (id: number | null) => void;
}) {
 return (
  <div className='text-sm'>
   {roots.length === 0 ? (
    <div className='text-gray-500'>No folders</div>
   ) : (
    <ul className='list-none pl-2'>
     {roots.map((r) => (
      <FolderItem
       key={r.id}
       node={r}
       level={0}
       selectedId={selectedId}
       onSelect={onSelect}
      />
     ))}
    </ul>
   )}
  </div>
 );
}
