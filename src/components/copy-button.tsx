"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-clipboard";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";
import { FC } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_APPEAR } from "@/lib/ui";

interface CopyButtonProps extends ButtonProps {
  value: string;
  onCopy?: () => void;
}

const CopyButton: FC<CopyButtonProps> = ({ value, onCopy, ...props }) => {
  const [wasCopied, copy] = useClipboard(1000);

  return (
    <Button
      variant="quaternary"
      size="icon-xs"
      className="active:text-fg-tertiary active:[&_svg]:text-icon-tertiary"
      onClick={() => {
        copy(value);
        onCopy?.();
      }}
      {...props}
    >
      <AnimatePresence mode="wait" initial={false}>
        {wasCopied ? (
          <motion.div
            key="check"
            initial={{ opacity: 0.2, scale: 0.97, filter: "blur(1px)" }}
            animate={{ opacity: 1.2, scale: 1.2, filter: "blur(0px)" }}
            exit={{ opacity: 0.2, scale: 0.97, filter: "blur(1px)" }}
            transition={{ duration: 0.10, ease: EASE_APPEAR }}
          >
            <CheckIcon className="h-4 w-4" />
          </motion.div>
        ) : (
          <motion.div
            key="copy"
            initial={{ opacity: 0.2, scale: 0.90, filter: "blur(1px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0.2, scale: 0.90, filter: "blur(1px)" }}
            transition={{ duration: 0.10, ease: EASE_APPEAR }}
          >
            <CopyIcon className="h-4 w-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </Button>
  );
};

export default CopyButton;
