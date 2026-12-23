"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";

const RobotArm = dynamic(() => import("./RobotArm"), { ssr: false });

/** If WebGL is unavailable, the hero simply goes without the arm. */
class HideOnError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const query = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function ArmStage({ hint }: { hint: string }) {
  const still = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return (
    <HideOnError>
      <div className="relative min-h-72 flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:top-16 lg:w-[62%]">
        <div aria-hidden className="arm-fade absolute inset-x-0 bottom-9 top-0 lg:bottom-0">
          <RobotArm still={still} />
        </div>
        {!still && (
          <p className="pointer-events-none absolute inset-x-5 bottom-5 text-sm text-muted lg:left-auto lg:right-10 lg:text-right">
            {hint}
          </p>
        )}
      </div>
    </HideOnError>
  );
}
