import { ValidatedBody } from "../common/validated-body.js";
import {
  Inject,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard.js";
import { ArticlesService } from "./articles.service.js";
import { CreateArticleDto } from "./dto/create-article.dto.js";
import { UpdateArticleDto } from "./dto/update-article.dto.js";

@Controller("articles")
export class ArticlesController {
  constructor(@Inject(ArticlesService) private readonly articles: ArticlesService) {}

  @Get()
  findAll() {
    return this.articles.findAllPublic();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const article = await this.articles.findOne(id);
    if (!article) {
      throw new NotFoundException("Artikel tidak ditemukan");
    }
    return article;
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@ValidatedBody(CreateArticleDto) dto: CreateArticleDto) {
    return this.articles.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(":id")
  async update(@Param("id") id: string, @ValidatedBody(UpdateArticleDto) dto: UpdateArticleDto) {
    const updated = await this.articles.update(id, dto);
    if (!updated) {
      throw new NotFoundException("Artikel tidak ditemukan");
    }
    return updated;
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":id")
  async remove(@Param("id") id: string) {
    const removed = await this.articles.remove(id);
    if (!removed) {
      throw new NotFoundException("Artikel tidak ditemukan");
    }
    return { deleted: true };
  }
}
