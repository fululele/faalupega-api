import {
  Inject,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import type { Db } from "mongodb";
import { ObjectId } from "mongodb";
import { MONGO_DB } from "../mongo/mongo.constants";
import {
  DOCUMENTS_COLLECTION,
  StoredDocument,
} from "./document.types";

@Injectable()
export class DocumentsRepository {
  constructor(@Inject(MONGO_DB) private readonly db: Db | null) {}

  private collection() {
    if (!this.db) {
      throw new ServiceUnavailableException(
        "MongoDB is not configured. Set MONGO_URL to enable documents.",
      );
    }
    return this.db.collection<StoredDocument>(DOCUMENTS_COLLECTION);
  }

  async findAll(limit = 100): Promise<StoredDocument[]> {
    return this.collection()
      .find()
      .sort({ updatedAt: -1 })
      .limit(limit)
      .toArray();
  }

  async findById(id: string): Promise<StoredDocument | null> {
    if (!ObjectId.isValid(id)) {
      return null;
    }
    return this.collection().findOne({ _id: new ObjectId(id) });
  }

  async create(title: string, body: string): Promise<StoredDocument> {
    const now = new Date();
    const doc: StoredDocument = {
      title: title.trim(),
      body,
      createdAt: now,
      updatedAt: now,
    };
    const result = await this.collection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  async update(
    id: string,
    patch: Partial<Pick<StoredDocument, "title" | "body">>,
  ): Promise<StoredDocument | null> {
    if (!ObjectId.isValid(id)) {
      return null;
    }
    const $set: Partial<Pick<StoredDocument, "title" | "body" | "updatedAt">> =
      { updatedAt: new Date() };
    if (patch.title !== undefined) {
      $set.title = patch.title.trim();
    }
    if (patch.body !== undefined) {
      $set.body = patch.body;
    }
    if (Object.keys($set).length === 1) {
      return this.findById(id);
    }
    const result = await this.collection().findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set },
      { returnDocument: "after" },
    );
    return result ?? null;
  }

  async delete(id: string): Promise<boolean> {
    if (!ObjectId.isValid(id)) {
      return false;
    }
    const result = await this.collection().deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount === 1;
  }
}