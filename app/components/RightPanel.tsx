"use client";

export default function RightPanel({
 parentId,
 children,
}: {
 parentId: number | null;
 children?: React.ReactNode;
}) {
 return (
  <div className='p-4 bg-white rounded-lg shadow'>
   <div className='mb-4 text-sm'>
    <span className='font-semibold'>Selected folder:</span>{" "}
    {parentId == null ? "— none —" : parentId}
   </div>

   <div>
    <h3 className='text-base font-semibold mb-3 text-gray-800'>
     Direct subfolders
    </h3>
    <div className='space-y-1'>{children}</div>
   </div>
  </div>
 );
}
