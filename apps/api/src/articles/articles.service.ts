import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Article } from "../database/entities/article.entity.js";

export type ArticleInput = {
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  gambar?: string | null;
  dipublikasikan?: boolean;
};

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private readonly repo: Repository<Article>,
  ) {}

  findAllPublic(): Promise<Article[]> {
    return this.repo.find({
      where: { dipublikasikan: true },
      order: { tanggal: "DESC" },
    });
  }

  findOne(id: string): Promise<Article | null> {
    return this.repo.findOne({ where: { id } });
  }

  create(input: ArticleInput): Promise<Article> {
    const entity = this.repo.create({
      judul: input.judul,
      kategori: input.kategori,
      tanggal: input.tanggal,
      isi: input.isi,
      gambar: input.gambar ?? null,
      dipublikasikan: input.dipublikasikan ?? true,
    });
    return this.repo.save(entity);
  }

  async update(id: string, input: Partial<ArticleInput>): Promise<Article | null> {
    const entity = await this.findOne(id);
    if (!entity) return null;
    Object.assign(entity, input);
    return this.repo.save(entity);
  }

  async remove(id: string): Promise<boolean> {
    const entity = await this.findOne(id);
    if (!entity) return false;
    await this.repo.remove(entity);
    return true;
  }
}
