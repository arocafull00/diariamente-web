import { Face } from "@/components/faces/face";

export function AppLoading() {
  return (
    <div className="flex min-h-svh flex-1 items-center justify-center">
      <div
        className="flex animate-in flex-col items-center gap-1 duration-300 ease-out-quart fade-in fill-mode-both [animation-delay:150ms]"
        aria-hidden="true"
      >
        <Face
          faceId="01_gradiente"
          size={64}
          priority
          className="size-14 origin-bottom motion-safe:animate-face-wait motion-reduce:animate-pulse"
        />
        <span className="h-1.5 w-10 rounded-full bg-foreground/10 motion-safe:animate-face-wait-shadow" />
      </div>
      <span className="sr-only" role="status">
        Cargando la aplicación
      </span>
    </div>
  );
}
