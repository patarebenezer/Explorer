"use client";
import { IFolder } from "@/types/folder";
import { useEffect, useState } from "react";

export function useFolders() {
 const [folders, setFolders] = useState<IFolder[]>([]);
 const [loading, setLoading] = useState(false);

 useEffect(() => {
  const fetchFolders = async () => {
   setLoading(true);
   try {
    const res = await fetch("/api/folders");
    const data: IFolder[] = await res.json();
    setFolders(data);
   } catch (err) {
    console.error("Failed to fetch folders:", err);
   } finally {
    setLoading(false);
   }
  };
  fetchFolders();
 }, []);

 return { folders, loading };
}
