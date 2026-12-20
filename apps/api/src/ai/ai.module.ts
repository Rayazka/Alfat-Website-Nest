import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { AiController } from "./ai.controller.js";
import { GroqProvider } from "./groq.provider.js";

@Module({
  imports: [
    ConfigModule,
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: Number(config.get("THROTTLE_TTL") ?? 60000),
          limit: Number(config.get("THROTTLE_LIMIT") ?? 5),
        },
      ],
    }),
  ],
  controllers: [AiController],
  providers: [GroqProvider],
})
export class AiModule {}
