"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Accessible listbox select, built without a portal or scroll lock.
 *
 * Radix Select locks body scroll while open; with `scrollbar-gutter: stable`
 * that compensation shifts the whole page. This version positions its list
 * absolutely under the trigger (flipping upward near the viewport bottom), so
 * opening it never reflows or jumps the layout.
 *
 * Keyboard: ↓/↑ open and move, Enter/Space select, Esc closes, Home/End jump.
 */

type SelectContextValue = {
  value: string;
  labels: Record<string, string>;
  open: boolean;
  flipUp: boolean;
  setOpen: (open: boolean) => void;
  choose: (value: string) => void;
  active: number;
  setActive: (index: number) => void;
  listId: string;
  optionCount: number;
};

const SelectContext = React.createContext<SelectContextValue | null>(null);

function useSelect() {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("Select parts must be used inside <Select>");
  return ctx;
}

/** Collect `value → label` from SelectItem children so the trigger can show the label. */
function collectLabels(node: React.ReactNode, into: Record<string, string> = {}): Record<string, string> {
  React.Children.forEach(node, (child) => {
    if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) return;
    if (child.type === SelectItem && typeof child.props.value === "string") {
      into[child.props.value] = typeof child.props.children === "string" ? child.props.children : child.props.value;
    } else if (child.props.children) {
      collectLabels(child.props.children, into);
    }
  });
  return into;
}

function Select({
  value,
  defaultValue = "",
  onValueChange,
  children,
  disabled,
}: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpenState] = React.useState(false);
  const [flipUp, setFlipUp] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const listId = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const labels = React.useMemo(() => collectLabels(children), [children]);
  const optionCount = Object.keys(labels).length;

  const setOpen = React.useCallback((next: boolean) => {
    if (next && rootRef.current) {
      // decide direction at the moment of opening, based on free space
      const rect = rootRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setFlipUp(spaceBelow < 260 && rect.top > spaceBelow);
      setActive(Math.max(0, Object.keys(labels).indexOf(current)));
    }
    setOpenState(next);
  }, [labels, current]);

  const choose = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
    setOpenState(false);
  };

  // close on outside pointer-down
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenState(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <SelectContext.Provider
      value={{ value: current, labels, open, flipUp, setOpen, choose, active, setActive, listId, optionCount }}
    >
      <div ref={rootRef} className="relative w-full" data-disabled={disabled || undefined} aria-disabled={disabled || undefined}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

const SelectTrigger = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<"button">>(
  function SelectTrigger({ className, children, onKeyDown, ...props }, ref) {
    const { open, setOpen, active, setActive, choose, labels, listId, value, optionCount } = useSelect();
    const keys = Object.keys(labels);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      if (!open) {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
          e.preventDefault();
          setOpen(true);
        }
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(Math.min(optionCount - 1, active + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(Math.max(0, active - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        setActive(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActive(optionCount - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (keys[active]) choose(keys[active]);
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        data-state={open ? "open" : "closed"}
        data-placeholder={value ? undefined : ""}
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
        className={cn(
          "group flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-input bg-card/70 px-3.5 text-[14px] outline-none transition-[border-color,box-shadow] duration-200",
          "hover:border-foreground/25 focus-visible:border-iris/60 focus-visible:ring-[3px] focus-visible:ring-iris/20",
          "aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50",
          "[&>span]:truncate",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-iris"
        />
      </button>
    );
  },
);

function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, labels } = useSelect();
  const label = labels[value];
  return <span className={cn(!label && "text-muted-foreground/65")}>{label ?? placeholder ?? ""}</span>;
}

function SelectContent({ className, align = "start", children }: { className?: string; align?: "start" | "end"; children: React.ReactNode }) {
  const { open, flipUp, listId } = useSelect();
  if (!open) return null;
  return (
    <div
      role="listbox"
      id={listId}
      className={cn(
        "absolute z-50 min-w-full max-h-72 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-2xl",
        "animate-in fade-in-0 duration-200 [animation-timing-function:cubic-bezier(0.22,1,0.36,1)]",
        flipUp ? "bottom-full mb-1.5 slide-in-from-bottom-1" : "top-full mt-1.5 slide-in-from-top-1",
        align === "end" ? "end-0" : "start-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

const SelectItem = React.forwardRef<HTMLDivElement, { value: string; children: React.ReactNode; className?: string }>(
  function SelectItem({ value, children, className }, ref) {
    const { value: current, choose, active, setActive, labels } = useSelect();
    const index = Object.keys(labels).indexOf(value);
    const selected = current === value;
    return (
      <div
        ref={ref}
        role="option"
        aria-selected={selected}
        data-highlighted={index === active || undefined}
        onPointerMove={() => setActive(index)}
        onClick={() => choose(value)}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-lg py-2.5 ps-8 pe-3 text-[13.5px] transition-colors duration-150",
          index === active && "bg-secondary text-foreground",
          selected && "font-medium text-iris",
          className,
        )}
      >
        <span className="absolute start-2.5 flex size-4 items-center justify-center">
          {selected && <Check aria-hidden className="size-4 text-iris" />}
        </span>
        {children}
      </div>
    );
  },
);

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
