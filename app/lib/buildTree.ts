import { IFolder } from "@/types/folder";

export type FolderNode = IFolder & { children: FolderNode[] };

export function buildTree(folders: IFolder[]): FolderNode[] {
 const map = new Map<number, FolderNode>();
 const roots: FolderNode[] = [];

 folders.forEach((f) => map.set(f.id, { ...f, children: [] }));

 folders.forEach((f) => {
  const node = map.get(f.id)!;
  if (!f.parentId) {
   roots.push(node);
  } else {
   const parent = map.get(f.parentId);
   if (parent) {
    parent.children.push(node);
   } else {
    roots.push(node);
   }
  }
 });

 const sortTree = (node: FolderNode) => {
  node.children.sort((a, b) => a.name.localeCompare(b.name));
  node.children.forEach(sortTree);
 };

 roots.forEach(sortTree);
 return roots;
}
