import {
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class UpdateArticleDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  judul?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  kategori?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  tanggal?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  isi?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  gambar?: string;

  @IsOptional()
  @IsBoolean()
  dipublikasikan?: boolean;
}
