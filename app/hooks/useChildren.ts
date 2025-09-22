"use client";
import { useEffect, useState } from "react";
import { IFolder } from "@/types/folder";

export function useChildren(parentId: number | null) {
 const [children, setChildren] = useState<IFolder[]>([]);

 useEffect(() => {
  if (!parentId) {
   setChildren([]);
   return;
  }

  const fetchChildren = async () => {
   try {
    const res = await fetch(`/api/folders/${parentId}/children`);
    const data: IFolder[] = await res.json();
    setChildren(Array.isArray(data) ? data : []);
   } catch (err) {
    console.error("Failed to fetch children:", err);
    setChildren([]);
   }
  };

  fetchChildren();
 }, [parentId]);

 return children;
}
