"use client";

import { useState } from "react";

/** Outlines every element on the page, to show how it's put together. */
export default function WireframeToggle({ on, off }: { on: string; off: string }) {
  const [active, setActive] = useState(false);
  return (
    <button
      type="button"
      className="link min-h-11 cursor-pointer"
      onClick={() => {
        document.body.classList.toggle("wireframe", !active);
        setActive(!active);
      }}
    >
      {active ? off : on}
    </button>
  );
}
