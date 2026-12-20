import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import {
  TypeOrmModule,
  type TypeOrmModuleOptions,
} from "@nestjs/typeorm";
import { InitialSchema1797724800000 } from "./database/initial-schema";
import { validateEnvironment } from "./environment";
import { ArticlesModule } from "./articles/articles.module";
import { AuthModule } from "./auth/auth.module";
import { AiModule } from "./ai/ai.module";
import { Article } from "./database/entities/article.entity";
import { User } from "./database/entities/user.entity";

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
