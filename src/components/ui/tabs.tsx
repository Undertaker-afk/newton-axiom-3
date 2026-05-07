"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn, EASE_TRANSFORM } from "@/lib/ui";
import { motion } from "motion/react";

const TabsContext = React.createContext<{
  value?: string;
}>({});

function Tabs({
  className,
  defaultValue,
  value,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [stateValue, setStateValue] = React.useState(defaultValue ?? value);

  React.useEffect(() => {
    if (!stateValue) return;

    onValueChange?.(stateValue);
  }, [stateValue, onValueChange]);

  return (
    <TabsContext.Provider value={{ value: stateValue }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        className={cn("flex flex-col gap-6", className)}
        value={stateValue}
        onValueChange={setStateValue}
        {...props}
      />
    </TabsContext.Provider>
  );
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "border-b inline-flex gap-3 h-9 w-fit items-center justify-center px-6",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { value } = React.useContext(TabsContext);
  const isSelected = value === props.value;

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "text-fg-tertiary cursor-pointer hover:text-fg-secondary relative data-[state=active]:text-fg pb-1.5 !text-body-highlight inline-flex h-8.25 flex-1 items-center justify-center gap-1.5 whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-1 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      {children}
      {isSelected && (
        <motion.div
          layoutId="tabs-indicator"
          className="absolute inset-0 -bottom-0.5 border-b border-b-accent-main-highlight"
          initial={false}
          transition={{
            duration: 0.2,
            ease: EASE_TRANSFORM,
          }}
        />
      )}
    </TabsPrimitive.Trigger>
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
