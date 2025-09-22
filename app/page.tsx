"use client";

import { useState } from "react";
import { useChildren } from "@/hooks/useChildren";
import { useFolders } from "@/hooks/useFolders";
import { buildTree } from "@/lib/buildTree";
import FolderTree from "@/components/FolderTree";
import RightPanel from "@/components/RightPanel";

export default function Page() {
 const { folders } = useFolders();
 const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null);
 const children = useChildren(selectedFolderId);
 const tree = buildTree(folders);

 return (
  <div className='h-screen flex flex-col'>
   <header className='p-4 border-b bg-white shadow-sm'>
    <h1 className='text-xl font-bold text-gray-800'>Windows Explorer Demo</h1>
   </header>

   <div className='flex flex-1 overflow-hidden'>
    <aside className='w-80 border-r bg-gray-50 overflow-auto p-3'>
     <FolderTree
      roots={tree}
      selectedId={selectedFolderId}
      onSelect={setSelectedFolderId}
     />
    </aside>

    <main className='flex-1 overflow-auto p-6 bg-gray-50'>
     <RightPanel parentId={selectedFolderId}>
      {!selectedFolderId ? (
       <div className='text-gray-500 italic'>Select a folder on the left.</div>
      ) : children.length === 0 ? (
       <div className='text-gray-500 italic'>No subfolders</div>
      ) : (
       <ul className='divide-y divide-gray-200 rounded-md bg-white shadow'>
        {children.map((c) => (
         <li
          key={c.id}
          className='py-2 px-3 hover:bg-gray-800 transition-colors'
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
