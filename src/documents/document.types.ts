import type { ObjectId } from "mongodb";

export const DOCUMENTS_COLLECTION = "documents";

export interface StoredDocument {
  _id?: ObjectId;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentResponse {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}