// Folder dasar dari database
export interface IFolder {
 id: number;
 name: string;
 parentId: number | null;
 createdAt: string;
 updatedAt: string;
}

// FolderNode untuk tree, menambahkan children
export interface IFolderNode extends IFolder {
 children?: IFolderNode[];
}
