import { motion } from "motion/react";
import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";
import { useBlindCtx } from "@/lib/blind-context-provider";

type IProps = PropsWithChildren;

const Lens = ({ children }: IProps) => {
  const { isBlind } = useBlindCtx();
  return (
    <motion.section
      className={cn(
        // The section spans the whole page above the content, so it must not
        // take clicks itself: only the alert inside it does, while it is shown.
        "col-span-full row-span-full flex items-center justify-center w-full h-full z-50 lens pointer-events-none",
        { "visible *:pointer-events-auto": isBlind }
      )}
    >
      {children}
    </motion.section>
  );
};

export default Lens;
