import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1797724800000 implements MigrationInterface {
  async up(db: QueryRunner) {
    await db.query(`CREATE TABLE users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email varchar(255) NOT NULL UNIQUE,
      password_hash varchar(255) NOT NULL,
      name varchar(255),
      created_at timestamp NOT NULL DEFAULT now()
    )`);
    await db.query(`CREATE TABLE articles (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      judul varchar(255) NOT NULL,
      kategori varchar(100) NOT NULL,
      tanggal varchar(20) NOT NULL,
      isi text NOT NULL,
      gambar varchar(255),
      dipublikasikan boolean NOT NULL DEFAULT false,
      created_at timestamp NOT NULL DEFAULT now(),
      updated_at timestamp NOT NULL DEFAULT now()
    )`);
  }

  async down(db: QueryRunner) {
    await db.query("DROP TABLE articles");
    await db.query("DROP TABLE users");
  }
}
