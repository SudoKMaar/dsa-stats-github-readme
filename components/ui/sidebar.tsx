"use client";
import Link, { LinkProps } from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { HamburgerMenuIcon, Cross1Icon } from "@radix-ui/react-icons";
import React, { useState, createContext, useContext, useRef } from "react";
import { cn } from "@/lib/utils";

interface Links {
  label: string;
  href: string;
  icon: React.JSX.Element | React.ReactNode;
}

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate: boolean;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(
  undefined
);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  const [openState, setOpenState] = useState(false);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate: animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({
  children,
  open,
  setOpen,
  animate,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  );
};

export const SidebarBody = (props: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <DesktopSidebar {...props} />
      <MobileSidebar {...(props as React.ComponentProps<"div">)} />
    </>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  const { open, setOpen, animate } = useSidebar();
  return (
    <>
      <motion.div
        className={cn(
          "h-full px-4 py-4 hidden md:flex md:flex-col bg-orange-50 dark:bg-neutral-800 w-[256px] shrink-0",
          className
        )}
        animate={{
          width: animate ? (open ? "256px" : "70px") : "256px",
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        {...props}
      >
        {children}
      </motion.div>
    </>
  );
};

export const MobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const { open, setOpen } = useSidebar();
  const openButton = useRef<HTMLButtonElement>(null);
  // Closing with the close button or Escape hands focus back to the button
  // that opened the menu.
  const close = () => {
    setOpen(false);
    openButton.current?.focus();
  };
  // The menu covers the whole page: Escape closes it and Tab stays inside it.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    const items =
      e.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <>
      <div
        className={cn(
          "h-14 px-2 flex flex-row md:hidden items-center justify-between bg-orange-50 dark:bg-neutral-800 w-full"
        )}
        {...props}
      >
        <div className="z-20 flex justify-end w-full">
          <button
            ref={openButton}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            className="flex items-center justify-center rounded-md size-11 text-brand"
            onClick={() => setOpen(true)}
          >
            <HamburgerMenuIcon className="size-5" />
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              onKeyDown={onKeyDown}
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className={cn(
                "fixed h-full w-full inset-0 bg-orange-50 dark:bg-neutral-900 p-6 sm:p-10 z-100 flex flex-col justify-between",
                className
              )}
              // Following a page link closes the drawer; the theme toggle
              // leaves it open.
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a[href^='/']"))
                  setOpen(false);
              }}
            >
              <button
                type="button"
                aria-label="Close menu"
                autoFocus
                className="absolute z-50 flex items-center justify-center rounded-md right-4 top-6 size-11 text-brand sm:right-8 sm:top-10"
                onClick={close}
              >
                <Cross1Icon className="size-5" />
              </button>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export const SidebarLink = ({
  link,
  className,
  ...props
}: {
  link: Links;
  className?: string;
  props?: LinkProps;
}) => {
  const { open, animate } = useSidebar();
  return (
    <Link
      href={link.href}
      aria-label={link.label}
      className={cn(
        "flex items-center justify-start gap-2 group/sidebar py-2.5 pl-2 md:py-2",
        className
      )}
      {...props}
    >
      {link.icon}

      <motion.span
        animate={{
          display: animate ? (open ? "inline-block" : "none") : "inline-block",
          opacity: animate ? (open ? 1 : 0) : 1,
        }}
        className="text-neutral-700 dark:text-neutral-200 text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block p-0! m-0!"
      >
        {link.label}
      </motion.span>
    </Link>
  );
};
