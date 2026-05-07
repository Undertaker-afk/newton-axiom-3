import * as React from "react";
import { cn } from "@/lib/ui";
import { CloseIcon } from "@/components/ui/icons";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefixIcon?: React.ReactNode;
  readOnly?: boolean;
  error?: string;
  clearable: boolean;
}

function Input({
  className,
  type,
  prefixIcon,
  readOnly = false,
  error,
  clearable = false,
  onInput,
  ...props
}: InputProps) {
  const [hasValue, setHasValue] = React.useState(() => {
    // Check if there's an initial value
    const initialValue = props.value || props.defaultValue;
    return initialValue ? String(initialValue).length > 0 : false;
  });
  const inputRef = React.useRef<HTMLInputElement>(null);

  // hijack the input so we can track the hasValue state
  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    setHasValue(e.currentTarget.value.length > 0);
    if (onInput) {
      (onInput as (e: React.FormEvent<HTMLInputElement>) => void)(e);
    }
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();

      // Trigger input event which will call handleInput and update hasValue
      const event = new Event("input", { bubbles: true });
      inputRef.current.dispatchEvent(event);
    }
  };

  const showClearButton = clearable && hasValue && !readOnly && !props.disabled;

  const inputClasses = [
    // Base styles
    "flex h-9 w-full min-w-0 border bg-transparent px-2.5 py-1.5",
    "text-fg placeholder:text-fg-tertiary",
    "transition-colors outline-none",
    "caret-accent-main-highlight",
    // File input styles
    "file:text-fg file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
    // Selection styles
    "selection:bg-accent-main-code-highlight",
    // Interactive states
    "hover:border-stroke-active focus:border-stroke-active focus:bg-bg-highlight",
    // Duplicate hover + interactive state for display purposes
    "data-[display-state=hover]:border-stroke-active",
    "data-[display-state=active]:border-stroke-active data-[display-state=active]:bg-bg-highlight",
    // Disabled state
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    // Error state
    error ? "border-accent-error-highlight ring-accent-error-highlight" : "",
    // Responsive
    "md:text-sm",
  ].join(" ");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="relative">
        {prefixIcon && (
          <div
            className={cn(
              "absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-tertiary [&_svg]:size-4",
              props.disabled && "opacity-50"
            )}
          >
            {prefixIcon}
          </div>
        )}
        <input
          ref={inputRef}
          type={type}
          data-slot="input"
          className={cn(inputClasses, {
            "pl-7.5": prefixIcon,
            "pr-7.5": clearable && !props.disabled, // reserve space for clear button
          })}
          onInput={handleInput}
          readOnly={readOnly}
          {...props}
        />

        <button
          hidden={!showClearButton}
          type="button"
          onClick={handleClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-fg-tertiary hover:text-fg [&_svg]:size-4 transition-colors"
        >
          <CloseIcon />
        </button>
      </div>
      {readOnly && <p className="text-fg-tertiary">Read-only</p>}
      {error && <p className="text-accent-error-highlight">{error}</p>}
    </div>
  );
}

export { Input };
