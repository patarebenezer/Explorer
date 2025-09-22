/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";

import { useEffect, useMemo, useState } from "react";
import FolderTree from "./components/FolderTree";
import RightPanel from "./components/RightPanel";

type Folder = {
 id: number;
 name: string;
 parentId: number | null;
 createdAt: string;
 updatedAt: string;
};

type FolderNode = Folder & { children: FolderNode[] };

export default function Page() {
 const [folders, setFolders] = useState<Folder[]>([]);
 const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null);
 const [children, setChildren] = useState<Folder[]>([]);

 // fetch semua folder
 useEffect(() => {
  fetch("/api/folders")
   .then((res) => res.json())
   .then((data: Folder[]) => setFolders(data))
   .catch(console.error);
 }, []);

 // bikin tree nested untuk panel kiri
 const tree = useMemo<FolderNode[]>(() => {
  const map = new Map<number, FolderNode>();
  const roots: FolderNode[] = [];

  folders.forEach((f) => map.set(f.id, { ...f, children: [] }));
  folders.forEach((f) => {
   if (f.parentId == null) roots.push(map.get(f.id)!);
   else {
    const parent = map.get(f.parentId);
    parent ? parent.children.push(map.get(f.id)!) : roots.push(map.get(f.id)!);
   }
  });

  // sort recursive
  const sortRec = (node: FolderNode): void => {
   node.children.sort((a, b) => a.name.localeCompare(b.name));
   node.children.forEach(sortRec);
  };
  roots.forEach(sortRec);

  return roots;
 }, [folders]);

 // ambil subfolder setiap kali selection berubah
 useEffect(() => {
  if (selectedFolderId == null) {
   setChildren([]);
   return;
  }
  fetch(`/api/folders/${selectedFolderId}/children`)
   .then((res) => res.json())
   .then((data: Folder[]) => setChildren(data))
   .catch(console.error);
 }, [selectedFolderId]);

 return (
  <div className='h-screen flex flex-col'>
   {/* Header */}
   <header className='p-4 border-b bg-white shadow-sm'>
    <h1 className='text-xl font-bold text-gray-800'>Windows Explorer Demo</h1>
   </header>

   {/* Body */}
   <div className='flex flex-1 overflow-hidden'>
    {/* Left panel */}
    <aside className='w-80 border-r bg-gray-50 overflow-auto p-3'>
     <FolderTree
      roots={tree}
      selectedId={selectedFolderId}
      onSelect={setSelectedFolderId}
     />
    </aside>

    {/* Right panel */}
    <main className='flex-1 overflow-auto p-6 bg-gray-50'>
     <RightPanel parentId={selectedFolderId}>
      {selectedFolderId == null ? (
       <div className='text-gray-500 italic'>Select a folder on the left.</div>
      ) : children.length === 0 ? (
       <div className='text-gray-500 italic'>No subfolders</div>
      ) : (
       <ul className='divide-y divide-gray-200 rounded-md bg-gray-800 shadow'>
        {children.map((c) => (
         <li
          key={c.id}
          className='py-2 px-3 hover:bg-gray-100 transition-colors'
         >
          {c.name}
         </li>
        ))}
       </ul>
      )}
     </RightPanel>
    </main>
   </div>
  </div>
 );
}
