import { ValidatedBody } from "../common/validated-body.js";
import {
  Inject,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ThrottlerGuard } from "@nestjs/throttler";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard.js";
import { AiDraftDto } from "./dto/ai-draft.dto.js";
import { GroqProvider } from "./groq.provider.js";
import { normalize } from "./normalize.js";

@Controller("ai")
export class AiController {
  constructor(@Inject(GroqProvider) private readonly provider: GroqProvider) {}

  @UseGuards(JwtAuthGuard, ThrottlerGuard)
  @HttpCode(HttpStatus.OK)
  @Post("article-draft")
  async draft(@ValidatedBody(AiDraftDto) dto: AiDraftDto) {
    const raw = await this.provider.generateDraft(dto.note);
    const today = new Date().toISOString().slice(0, 10);
    return normalize(raw, dto.note, today);
  }
}
