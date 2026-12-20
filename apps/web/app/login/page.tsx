"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AccessPage } from "@/components/Journal";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { Input } from "@/components/ui/form";
import { Link, Text } from "@/components/ui/typography";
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
    <AccessPage>
      {error ? <Alert tone="danger" title="Login gagal" description={error} className="mb-4" /> : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <Input
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          id="login-password"
          label="Kata sandi"
          type="password"
          autoComplete="current-password"
          placeholder="Kata sandi akun"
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
    </AccessPage>
  );
}
