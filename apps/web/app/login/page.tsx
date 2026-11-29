"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/display";
import { Alert } from "@/components/ui/feedback";
import { Input } from "@/components/ui/form";
import { Container } from "@/components/ui/layout";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { api, type ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await api.login({ email, password });
      setToken(result.accessToken);
      router.push("/dashboard");
    } catch (cause) {
      const failure = cause as ApiError;
      setError(failure.message ?? "Login gagal");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center bg-surface-subtle py-12">
      <Container className="flex justify-center">
        <Card className="w-full max-w-sm p-6 sm:p-8">
          <div className="mb-6 flex flex-col items-center gap-3 text-center">
            <Logo className="h-12" />
            <Eyebrow>Area Admin</Eyebrow>
            <Heading level={3}>Masuk ke Dashboard</Heading>
          </div>

          {error ? (
            <Alert tone="danger" title="Login gagal" description={error} className="mb-4" />
          ) : null}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <Input
              id="login-email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="admin@alfath.id"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Input
              id="login-password"
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Minimal 8 karakter"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Masuk
            </Button>
          </form>

          <Text size="sm" tone="muted" className="mt-5 text-center">
            Belum punya akun? <Link href="/register">Daftar di sini</Link>
          </Text>
          <Text size="xs" className="mt-3 text-center">
            <Link href="/">Kembali ke beranda</Link>
          </Text>
        </Card>
      </Container>
    </main>
  );
}
