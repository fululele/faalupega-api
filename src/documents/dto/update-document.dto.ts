import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class UpdateDocumentDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  title?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  body?: string;
}