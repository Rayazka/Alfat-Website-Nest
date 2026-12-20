import { ValidatedBody } from "../common/validated-body";
import {
  Inject,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ThrottlerGuard } from "@nestjs/throttler";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { AiDraftDto } from "./dto/ai-draft.dto";
import { GroqProvider } from "./groq.provider";
import { normalize } from "./normalize";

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
