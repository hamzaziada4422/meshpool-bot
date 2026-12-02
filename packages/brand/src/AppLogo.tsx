import { createSignal, onCleanup } from "solid-js";
import {
  APP_LOGO_GRADIENT,
  APP_LOGO_GRADIENT_DEV,
  APP_LOGO_GRADIENT_PREVIEW,
  APP_LOGO_MESH_PATH,
  APP_LOGO_SIZE,
} from "./app-logo-shape";

export type AppLogoAnimation = "none" | "blink" | "look-around" | "surprised" | "pulse";
export type AppLogoVariant = "production" | "dev" | "preview";

export interface AppLogoProps {
  variant: AppLogoVariant;
  animation?: AppLogoAnimation;
  interactive?: boolean;
  pointerArea?: HTMLElement | undefined;
  class?: string;
}

const IDLE_PERIOD = 6_000;
const FIRST_IDLE_DELAY = 2_112;

export function AppLogo(props: AppLogoProps) {
  const [idle, setIdle] = createSignal(false);
  const [clickReaction, setClickReaction] = createSignal(false);
  const [easterEgg, setEasterEgg] = createSignal(false);
  const animation = () => props.animation ?? "none";
  let clickReactionTimer: number | undefined;
  let easterEggTimer: number | undefined;
  let idleTimer: number | undefined;
  let logoElement: SVGSVGElement | undefined;
  const gradientId = `app-logo-gradient-${Math.random().toString(36).slice(2)}`;
  let rapidClicks: number[] = [];

  function shouldReduceMotion(): boolean {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }

  function triggerClickReaction(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    window.clearTimeout(clickReactionTimer);
    setClickReaction(false);
    void logoElement?.getBoundingClientRect();
    setClickReaction(true);
    clickReactionTimer = window.setTimeout(() => setClickReaction(false), 520);
  }

  function registerRapidClick(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    const now = performance.now();
    rapidClicks = [...rapidClicks.filter((time) => now - time < 900), now];
    if (rapidClicks.length < 5) return;

    rapidClicks = [];
    window.clearTimeout(easterEggTimer);
    setEasterEgg(false);
    void logoElement?.getBoundingClientRect();
    setEasterEgg(true);
    easterEggTimer = window.setTimeout(() => setEasterEgg(false), 1200);
  }

  function handleClick(): void {
    triggerClickReaction();
    registerRapidClick();
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    triggerClickReaction();
  }

  if (animation() !== "none" && !shouldReduceMotion()) {
    idleTimer = window.setTimeout(() => {
      setIdle(true);
      idleTimer = window.setInterval(() => {
        setIdle(false);
        void logoElement?.getBoundingClientRect();
        setIdle(true);
      }, IDLE_PERIOD);
    }, FIRST_IDLE_DELAY);
  }

  onCleanup(() => {
    globalThis.clearTimeout(clickReactionTimer);
    globalThis.clearTimeout(easterEggTimer);
    globalThis.clearTimeout(idleTimer);
    globalThis.clearInterval(idleTimer);
  });

  const gradient = () =>
    props.variant === "dev"
      ? APP_LOGO_GRADIENT_DEV
      : props.variant === "preview"
        ? APP_LOGO_GRADIENT_PREVIEW
        : APP_LOGO_GRADIENT;

  return (
    <svg
      ref={(element) => (logoElement = element)}
      class={`app-logo ${props.class ?? ""}`.trim()}
      data-animation={animation()}
      data-idle={idle() ? "" : undefined}
      data-click-reaction={clickReaction() ? "pulse" : undefined}
      data-easter-egg={easterEgg() ? "party" : undefined}
      data-interactive={props.interactive ? "true" : undefined}
      data-variant={props.variant}
      viewBox={`0 0 ${APP_LOGO_SIZE} ${APP_LOGO_SIZE}`}
      aria-hidden={props.interactive ? undefined : "true"}
      aria-label={props.interactive ? "Animate Meshpool Bot logo" : undefined}
      role={props.interactive ? "button" : undefined}
      tabindex={props.interactive ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color={gradient().from} />
          <stop offset="1" stop-color={gradient().to} />
        </linearGradient>
      </defs>
      <path class="app-logo-mesh" d={APP_LOGO_MESH_PATH} fill={`url(#${gradientId})`} />
    </svg>
  );
}
