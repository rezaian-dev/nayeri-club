import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

/**
 * Refined switch: 46×26 track, gradient when on, a soft-shadowed thumb that
 * glides on a calm curve. Thumb is anchored to the logical start edge so it
 * works in the RTL layout without any direction hacks.
 */
function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-xl border border-transparent outline-hidden transition-colors duration-300",
        "data-[state=checked]:bg-[linear-gradient(120deg,var(--iris),var(--aqua))] data-[state=checked]:shadow-[0_0_18px_-6px_var(--iris)]",
        "data-[state=unchecked]:bg-foreground/15 data-[state=unchecked]:shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)]",
        "focus-visible:ring-[3px] focus-visible:ring-iris/30 active:scale-[0.97]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none absolute start-[3px] top-[3px] block size-5 rounded-full bg-white",
          "shadow-[0_2px_6px_rgba(0,0,0,0.28),inset_0_-1px_1px_rgba(0,0,0,0.08)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "data-[state=checked]:-translate-x-[20px] data-[state=unchecked]:translate-x-0",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
