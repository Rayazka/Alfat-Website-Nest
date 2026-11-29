import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("articles")
export class Article {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 255 })
  judul: string;

  @Column({ type: "varchar", length: 100 })
  kategori: string;

  @Column({ type: "varchar", length: 20 })
  tanggal: string;

  @Column({ type: "text" })
  isi: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  gambar: string | null;

  @Column({ type: "boolean", default: false })
  dipublikasikan: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
