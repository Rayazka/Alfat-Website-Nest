import { IsString, MaxLength, MinLength } from "class-validator";

export class AiDraftDto {
  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  note: string;
}
