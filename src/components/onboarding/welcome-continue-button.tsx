"use client";

import { LoaderCircle } from "lucide-react";

import { TapButton } from "@/components/motion/tap-button";

type WelcomeContinueButtonProps = {
  label: string;
  disabled: boolean;
  pending: boolean;
  onClick: () => void;
};

export function WelcomeContinueButton({
  label,
  disabled,
  pending,
  onClick,
}: WelcomeContinueButtonProps) {
  return (
    <TapButton
      type="button"
      className="btn-primary flex h-11 w-full items-center justify-center gap-2 rounded-[8px] px-[18px] text-base font-semibold disabled:pointer-events-none disabled:opacity-50"
      disabled={disabled || pending}
      onClick={onClick}
    >
      {pending ? (
        <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      ) : null}
      {label}
    </TapButton>
  );
}
