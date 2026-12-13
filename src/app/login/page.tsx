import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { currentUsername } from "@/lib/auth-actions";
import { SITE_NAME } from "@/lib/site";
import { LoginForm } from "@/app/login/login-form";

export const metadata: Metadata = {
  title: "Ingresar",
  description: "Acceso a la gestión de reservas",
};

export default async function LoginPage() {
  if ((await currentUsername()) !== null) {
    redirect("/calendar");
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {SITE_NAME}
      </h1>
      <LoginForm />
    </main>
  );
}
