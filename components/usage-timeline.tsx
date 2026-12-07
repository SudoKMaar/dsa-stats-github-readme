"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const UsageTimeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full lg:px-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto py-4 px-4 md:px-8 lg:px-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 text-black dark:text-white max-w-5xl">
          <span className="text-brand">DSA Tracker </span> Usage Guide
        </h1>
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-4xl">
          A Step-by-Step Guide to Showcasing Your DSA Skills and Setting Up
          Automation with GitHub Actions
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-10">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-2 md:pt-10 lg:gap-10"
          >
            <div className="sticky flex flex-col lg:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm lg:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-orange-50 dark:bg-neutral-800 flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-brand border border-neutral-300 dark:border-neutral-700 p-2" />
              </div>
              <h3 className="hidden lg:block text-xl lg:pl-20 lg:text-5xl font-bold text-neutral-500 dark:text-neutral-500 ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-16 pr-2 sm:pl-20 sm:pr-4 lg:pl-4 w-full min-w-0">
              <h3 className="lg:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-0% via-orange-50 dark:via-neutral-800 to-transparent to-99%  mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-linear-to-t from-purple-500 via-blue-500 to-transparent from-0% via-10% rounded-full"
          />
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 lg:px-10">
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-4xl">
          Voila! 🎉 You now have a beautiful dsa stat dashboard on your GitHub
          profile!{" "}
        </p>
      </div>
    </div>
  );
};
