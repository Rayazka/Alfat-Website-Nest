"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AccessPage } from "@/components/Journal";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { Input } from "@/components/ui/form";
import { Link, Text } from "@/components/ui/typography";
import { api, type ApiError } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.register({ email, password, name: name || undefined });
      router.push("/login");
    } catch (cause) {
      const failure = cause as ApiError;
      setError(failure.message ?? "Registrasi gagal");
      setLoading(false);
    }
  }

  return (
    <AccessPage register>
      {error ? (
        <Alert tone="danger" title="Registrasi gagal" description={error} className="mb-4" />
      ) : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <Input
          id="register-name"
          label="Nama (opsional)"
          autoComplete="name"
          placeholder="Nama lengkap"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <Input
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          id="register-password"
          label="Kata sandi"
          type="password"
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Daftar
        </Button>
      </form>

      <Text size="sm" tone="muted" className="mt-5 text-center">
        Sudah punya akun? <Link href="/login">Masuk di sini</Link>
      </Text>
    </AccessPage>
  );
}
