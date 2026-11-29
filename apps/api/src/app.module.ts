import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import {
  TypeOrmModule,
  type TypeOrmModuleOptions,
} from "@nestjs/typeorm";
import { ArticlesModule } from "./articles/articles.module";
import { AuthModule } from "./auth/auth.module";
import { Article } from "./database/entities/article.entity";
import { User } from "./database/entities/user.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: "../../.env" }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => ({
        type: "postgres",
        url: config.get<string>("DATABASE_URL"),
        entities: [User, Article],
        synchronize: config.get<string>("NODE_ENV") !== "production",
      }),
    }),
    AuthModule,
    ArticlesModule,
  ],
})
export class AppModule {}
