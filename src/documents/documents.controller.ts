import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ParseIntPipe } from "@nestjs/common/pipes";
import { DocumentResponse } from "./document.types";
import { CreateDocumentDto } from "./dto/create-document.dto";
import { UpdateDocumentDto } from "./dto/update-document.dto";
import { DocumentsService } from "./documents.service";

@Controller("documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get()
  list(
    @Query("limit", new ParseIntPipe({ optional: true })) limit?: number,
  ): Promise<DocumentResponse[]> {
    return this.documentsService.list(limit);
  }

  @Get(":id")
  getById(@Param("id") id: string): Promise<DocumentResponse> {
    return this.documentsService.getById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateDocumentDto): Promise<DocumentResponse> {
    return this.documentsService.create(dto);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: UpdateDocumentDto,
  ): Promise<DocumentResponse> {
    return this.documentsService.update(id, dto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param("id") id: string): Promise<void> {
    return this.documentsService.remove(id);
  }
}