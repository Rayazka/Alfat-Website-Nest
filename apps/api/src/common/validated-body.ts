import { Body, type Type, ValidationPipe } from "@nestjs/common";

// The Vercel dev transpiler can omit design:paramtypes.
export function ValidatedBody(expectedType: Type) {
  return Body(new ValidationPipe({
    expectedType,
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
}
