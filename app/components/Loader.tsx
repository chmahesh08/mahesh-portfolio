"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 1,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#050505]"
        >
          {/* =========================================
              SUBTLE BACKGROUND
          ========================================== */}

          <div
            className="
              absolute inset-0
              opacity-[0.025]
              bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),
              linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)]
              bg-[size:80px_80px]
            "
          />

          {/* =========================================
              SOFT CENTER LIGHT
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.8,
              ease: "easeOut",
            }}
            className="
              absolute
              left-1/2
              top-1/2
              h-[450px]
              w-[450px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-white/[0.025]
              blur-[120px]
            "
          />

          {/* =========================================
              STAR 1
          ========================================== */}

          <motion.span
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0.5],
            }}
            transition={{
              duration: 1.5,
              delay: 0.15,
              ease: "easeOut",
            }}
            className="
              absolute
              left-[28%]
              top-[38%]
              text-sm
              text-white
              drop-shadow-[0_0_10px_white]
            "
          >
            ✦
          </motion.span>

          {/* =========================================
              STAR 2
          ========================================== */}

          <motion.span
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.3, 0.5],
            }}
            transition={{
              duration: 1.4,
              delay: 0.4,
              ease: "easeOut",
            }}
            className="
              absolute
              right-[29%]
              top-[35%]
              text-xs
              text-white
              drop-shadow-[0_0_10px_white]
            "
          >
            ✦
          </motion.span>

          {/* =========================================
              STAR 3
          ========================================== */}

          <motion.span
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.6, 0.4],
            }}
            transition={{
              duration: 1.6,
              delay: 0.65,
              ease: "easeOut",
            }}
            className="
              absolute
              left-[34%]
              bottom-[36%]
              text-[10px]
              text-white
              drop-shadow-[0_0_8px_white]
            "
          >
            ✦
          </motion.span>

          {/* =========================================
              STAR 4
          ========================================== */}

          <motion.span
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.4, 0.4],
            }}
            transition={{
              duration: 1.5,
              delay: 0.85,
              ease: "easeOut",
            }}
            className="
              absolute
              right-[35%]
              bottom-[38%]
              text-[10px]
              text-white
              drop-shadow-[0_0_8px_white]
            "
          >
            ✦
          </motion.span>

          {/* =========================================
              MAIN CONTENT
          ========================================== */}

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative text-center">

              {/* SOFTWARE ENGINEER */}

              <motion.p
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.15,
                  ease: "easeOut",
                }}
                className="
                  mb-7
                  text-[10px]
                  uppercase
                  tracking-[0.55em]
                  text-neutral-600
                "
              >
                Software Engineer
              </motion.p>

              {/* =========================================
                  NAME — TRUE BOTTOM → TOP REVEAL
              ========================================== */}

              <div className="relative">

                <motion.div
                  initial={{
                    clipPath: "inset(100% 0 0 0)",
                  }}
                  animate={{
                    clipPath: "inset(0% 0 0 0)",
                  }}
                  transition={{
                    duration: 2.0,
                    delay: 0.3,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="
                    text-5xl
                    font-semibold
                    leading-none
                    tracking-[-0.05em]
                    sm:text-7xl
                    md:text-8xl
                  "
                >

                  {/* MAHESH */}

                  <span className="text-white">
                    MAHESH
                  </span>

                  {/* GREEN DOT */}

                  <motion.span
                    initial={{
                      opacity: 0,
                      scale: 0.6,
                    }}
                    animate={{
                      opacity: [0, 1, 0.7, 1],
                      scale: [0.6, 1.2, 0.9, 1],
                    }}
                    transition={{
                      delay: 1.8,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                    className="
                      mx-[2px]
                      inline-block
                      text-green-400
                      drop-shadow-[0_0_14px_rgba(74,222,128,0.95)]
                    "
                  >
                    .
                  </motion.span>

                  {/* DEV */}

                  <motion.span
                    initial={{
                      opacity: 0,
                      x: -6,
                      filter: "blur(5px)",
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      delay: 2,
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    className="
                      relative
                      -top-1
                      ml-1
                      text-[0.4em]
                      font-medium
                      uppercase
                      tracking-[0.3em]
                      text-neutral-500
                    "
                  >
                    DEV
                  </motion.span>

                </motion.div>

                {/* =====================================
                    REVEAL LIGHT
                ====================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scaleX: 0.3,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scaleX: [0.3, 1, 0.3],
                  }}
                  transition={{
                    delay: 0.5,
                    duration: 2.8,
                    ease: "easeInOut",
                  }}
                  className="
                    pointer-events-none
                    absolute
                    bottom-0
                    left-1/2
                    h-px
                    w-[65%]
                    -translate-x-1/2
                    bg-white
                    shadow-[0_0_14px_4px_rgba(255,255,255,0.3)]
                  "
                />

              </div>

              {/* =========================================
                  TAGLINE
              ========================================== */}

              <motion.p
                initial={{
                  opacity: 0,
                  letterSpacing: "0.8em",
                }}
                animate={{
                  opacity: 1,
                  letterSpacing: "0.35em",
                }}
                transition={{
                  delay: 2.2,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                className="
                  mt-7
                  text-[9px]
                  uppercase
                  text-neutral-600
                "
              >
                AI / ML • FULL STACK • CLOUD
              </motion.p>

              {/* =========================================
                  LIGHT LINE
              ========================================== */}

              <motion.div
                initial={{
                  width: 0,
                  opacity: 0,
                }}
                animate={{
                  width: 90,
                  opacity: 1,
                }}
                transition={{
                  delay: 2.6,
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="
                  relative
                  mx-auto
                  mt-9
                  h-px
                  overflow-hidden
                  bg-white/10
                "
              >
                <motion.div
                  initial={{
                    x: "-100%",
                  }}
                  animate={{
                    x: "250%",
                  }}
                  transition={{
                    duration: 1,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  className="
                    absolute
                    inset-y-0
                    w-1/3
                    bg-green-400
                    shadow-[0_0_10px_#4ade80]
                  "
                />
              </motion.div>

            </div>
          </div>

          {/* =========================================
              MINIMAL CORNERS
          ========================================== */}

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="
              absolute
              bottom-7
              left-7
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-neutral-700
            "
          >
            Hyderabad / India
          </motion.span>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="
              absolute
              bottom-7
              right-7
              text-[9px]
              tracking-[0.3em]
              text-neutral-700
            "
          >
            2026
          </motion.span>

        </motion.div>
      )}
    </AnimatePresence>
  );
}