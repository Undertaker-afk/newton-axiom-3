"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";

import { cn } from "@/lib/ui";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        [
          // Base layout and sizing
          "peer inline-flex h-4 w-8 shrink-0 items-center",
          // Border and outline
          "border outline-none",
          // Transitions
          "transition-all anim-ease-transform anim-duration-fast",
          // Cursor
          "cursor-pointer disabled:cursor-default",
          // Disabled state
          "disabled:pointer-events-none disabled:opacity-65",
          // Checked/Unchecked states
          "bg-bg data-[state=checked]:bg-accent-main-highlight",
          // Hover state
          "data-[state=unchecked]:hover:border-stroke-active data-[state=checked]:hover:bg-accent-main-hover",
          "data-[display-state=hover]:data-[state=unchecked]:border-stroke-active data-[display-state=hover]:data-[state=checked]:bg-accent-main-hover", // duplicated hover, for display purposes
          // Focus state
          "focus-visible:ring-1 focus-visible:ring-accent-main-highlight focus-visible:ring-offset-1 focus-visible:ring-offset-bg",
          "data-[display-state=focus]:ring-1 data-[display-state=focus]:ring-accent-main-highlight data-[display-state=focus]:ring-offset-1 data-[display-state=focus]:ring-offset-bg", // duplicated focus, for display purposes
        ].join(" "),
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          [
            // Base layout and sizing
            "block size-2.5",
            // Pointer events
            "pointer-events-none",
            // Ring
            "ring-0",
            // Transitions
            "transition-transform anim-ease-transform anim-duration-fast",
            // Background states
            "bg-fill-highlight data-[state=checked]:bg-bg",
            // Position states
            "data-[state=checked]:translate-x-4.5 data-[state=unchecked]:translate-x-0.5",
          ].join(" ")
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
