import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import {
  TypeOrmModule,
  type TypeOrmModuleOptions,
} from "@nestjs/typeorm";
import { InitialSchema1797724800000 } from "./database/initial-schema.js";
import { validateEnvironment } from "./environment.js";
import { ArticlesModule } from "./articles/articles.module.js";
import { AuthModule } from "./auth/auth.module.js";
import { AiModule } from "./ai/ai.module.js";
import { Article } from "./database/entities/article.entity.js";
import { User } from "./database/entities/user.entity.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: "../../.env",
      validate: validateEnvironment,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => ({
        type: "postgres",
        url: config.get<string>("DATABASE_URL"),
        entities: [User, Article],
        synchronize: config.get("NODE_ENV") === "development",
        migrations: [InitialSchema1797724800000],
        migrationsRun: config.get("NODE_ENV") === "production",
        installExtensions: config.get("NODE_ENV") === "development",
      }),
    }),
    AuthModule,
    ArticlesModule,
    AiModule,
  ],
})
export class AppModule {}
