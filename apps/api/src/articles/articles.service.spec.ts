import { describe, expect, it } from "vitest";
import { Article } from "../database/entities/article.entity.js";
import { ArticlesService } from "./articles.service.js";

class FakeRepository {
  rows: Article[] = [];
  private seq = 1;

  async find(options?: { where?: Record<string, unknown>; order?: unknown }) {
    const publishedOnly = options?.where?.dipublikasikan === true;
    return this.rows.filter((row) => !publishedOnly || row.dipublikasikan);
  }

  async findOne(options: { where: { id: string } }) {
    return this.rows.find((row) => row.id === options.where.id) ?? null;
  }

  async save(entity: Article) {
    if (!entity.id) {
      entity.id = `id-${this.seq++}`;
      this.rows.push(entity);
    }
    return entity;
  }

  async remove(entity: Article) {
    this.rows = this.rows.filter((row) => row.id !== entity.id);
    return entity;
  }

  create(data: Partial<Article>) {
    return { ...data } as Article;
  }
}

describe("ArticlesService", () => {
  it("hanya mengembalikan artikel terbit pada daftar publik", async () => {
    const repo = new FakeRepository();
    const service = new ArticlesService(repo as never);
    await service.create({
      judul: "Draft",
      kategori: "Kajian Rutin",
      tanggal: "2026-11-30",
      isi: "x",
      dipublikasikan: false,
    });
    await service.create({
      judul: "Terbit",
      kategori: "Berita Kegiatan",
      tanggal: "2026-11-30",
      isi: "y",
      dipublikasikan: true,
    });

    const list = await service.findAllPublic();
    expect(list).toHaveLength(1);
    expect(list[0].judul).toBe("Terbit");
  });

  it("membuat, memperbarui, dan menghapus artikel", async () => {
    const repo = new FakeRepository();
    const service = new ArticlesService(repo as never);

    const created = await service.create({
      judul: "Kajian",
      kategori: "Kajian Rutin",
      tanggal: "2026-11-30",
      isi: "isi",
      dipublikasikan: true,
    });
    expect(created.id).toBeTruthy();

    const updated = await service.update(created.id, { judul: "Kajian Baru" });
    expect(updated?.judul).toBe("Kajian Baru");

    await service.remove(created.id);
    expect(repo.rows).toHaveLength(0);
  });
});
