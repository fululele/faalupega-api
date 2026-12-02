import { Injectable, NotFoundException } from "@nestjs/common";
import { DocumentResponse, StoredDocument } from "./document.types";
import { CreateDocumentDto } from "./dto/create-document.dto";
import { UpdateDocumentDto } from "./dto/update-document.dto";
import { DocumentsRepository } from "./documents.repository";

@Injectable()
export class DocumentsService {
  constructor(private readonly documentsRepository: DocumentsRepository) {}

  async list(limit?: number): Promise<DocumentResponse[]> {
    const docs = await this.documentsRepository.findAll(limit);
    return docs.map((doc) => this.toResponse(doc));
  }

  async getById(id: string): Promise<DocumentResponse> {
    const doc = await this.documentsRepository.findById(id);
    if (!doc) {
      throw new NotFoundException("Document not found.");
    }
    return this.toResponse(doc);
  }

  async create(dto: CreateDocumentDto): Promise<DocumentResponse> {
    const doc = await this.documentsRepository.create(dto.title, dto.body);
    return this.toResponse(doc);
  }

  async update(id: string, dto: UpdateDocumentDto): Promise<DocumentResponse> {
    const doc = await this.documentsRepository.update(id, {
      title: dto.title,
      body: dto.body,
    });
    if (!doc) {
      throw new NotFoundException("Document not found.");
    }
    return this.toResponse(doc);
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.documentsRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException("Document not found.");
    }
  }

  private toResponse(doc: StoredDocument): DocumentResponse {
    return {
      id: doc._id!.toHexString(),
      title: doc.title,
      body: doc.body,
      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString(),
    };
  }
}