import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import logo from "../../../public/logo.png";

import { FaceCluster } from "@/components/faces/face-cluster";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Diariamente: diario emocional para tu terapia",
  description:
    "Diariamente es tu diario emocional: registra lo que sientes cada día y compártelo con tu psicólogo o psicóloga. Gratis para pacientes, en web y en Android.",
};

export default async function WelcomePage() {
  const { isAuthenticated } = await auth();

  if (isAuthenticated) {
    redirect("/");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col items-center px-6 py-10">
      <header className="flex items-center justify-center gap-2.5 py-1">
        <Image
          src={logo}
          alt=""
          width={32}
          height={32}
          priority
          className="size-8 rounded-lg"
        />
        <span className="text-lg font-bold tracking-tight text-primary">
          Diariamente
        </span>
      </header>
      <div className="flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-10 lg:mt-auto lg:flex-none">
        <FaceCluster className="lg:hidden" />
        <h1 className="text-center font-heading text-[2rem] font-black leading-[1.08] tracking-[-0.05em] text-foreground sm:text-[2.35rem]">
          Entiende cómo te sientes,
          <br />
          <span className="text-mood-lp-strong">día a día</span>
        </h1>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-3 pt-8 lg:mb-auto">
        <Link
          href="/onboarding"
          className={cn(buttonVariants({ size: "lg" }), "w-full")}
        >
          Empieza ahora
        </Link>
        <Link
          href="/login"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
        >
          Ya tengo una cuenta
        </Link>
      </div>
    </div>
  );
}
