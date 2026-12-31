import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiAperture,
  FiPlus,
} from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme";
import { useNavigate } from 'react-router-dom'
const headlineLines = [
  "Innovative Software",
  "Solutions for",
  "Your Business",

];

const capabilities = [
  "Web Applications",
  "Mobile Products",
  "Enterprise Systems",
  "UI / UX",
  "Automation & AI",
];

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const pageBg = isDark ? "#05070b" : "#f6f8fb";
  const primaryText = isDark ? "#ffffff" : "#0a0d12";
  const navigate = useNavigate()
  const scrollToPortfolio = () => {
    const section = document.getElementById("portfolio-projects");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.href = "/portfolio";
    }
  };

  const openChat = () => {
    window.dispatchEvent(
      new CustomEvent("open-chat", {
        detail: { source: "hero" },
      })
    );
  };

  return (
    <section
      className="relative isolate min-h-[75svh] w-full overflow-hidden" style={{ backgroundColor: pageBg, color: primaryText }}
    >
      {/* Background layers */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(3,6,11,.97) 0%, rgba(3,6,11,.88) 35%, rgba(3,6,11,.52) 68%, rgba(3,6,11,.68) 100%)",
          }}
        />

        <div
          className="absolute inset-x-0 top-0 h-1/3"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,.65), transparent)",
          }}
        />

        <div
          className="absolute inset-x-0 bottom-0 h-2/5"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,.78), transparent)",
          }}
        />

        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 78% 45%, rgba(46,111,255,.24), transparent 28%), radial-gradient(circle at 58% 75%, rgba(0,157,255,.08), transparent 30%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </motion.div>

      {/* Main hero content */}
      <motion.div
        className="relative z-10 flex min-h-[75svh] flex-col mt-2" initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 items-center px-5 pt-12 pb-6 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
          <div className="grid w-full grid-cols-1 items-center gap-12 md:gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,.92fr)] lg:gap-10 xl:gap-16">
            {/* Left column */}
            <motion.div
              className="relative mx-auto w-full max-w-[780px] text-center sm:text-left lg:mx-0"
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease }}
            >
              {/* Ambient glow */}
              <div className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 overflow-hidden sm:-inset-x-12">
                <motion.div
                  className="absolute left-[12%] top-[15%] h-64 w-64 rounded-full bg-blue-500/[0.10] blur-[100px] sm:h-80 sm:w-80"
                  animate={{
                    x: [0, 32, -18, 0],
                    y: [0, -22, 18, 0],
                    scale: [1, 1.12, 0.95, 1],
                    opacity: [0.35, 0.65, 0.4, 0.35],
                  }}
                  transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <motion.div
                  className="absolute left-[55%] top-[48%] h-40 w-40 rounded-full bg-cyan-400/[0.07] blur-[80px]"
                  animate={{
                    x: [-15, 24, -15],
                    y: [12, -16, 12],
                    opacity: [0.2, 0.55, 0.2],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>

              {/* Eyebrow */}
              <div className="mt-8 mb-3 flex items-center justify-center gap-2 whitespace-nowrap sm:mt-10 sm:mb-3 sm:justify-start sm:gap-3">
                <span className="h-px w-5 shrink-0 bg-blue-400/70 sm:w-8" />
                <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.12em] text-blue-200/70 sm:text-[10px] sm:tracking-[0.28em]">
                  Creative Technology Universe
                </span>
              </div>

              {/* Heading */}
              <h1
                className="mx-auto max-w-[850px] text-center font-lighter tracking-[-0.06em] sm:mx-0 sm:text-left sm:text-[42px]" style={{ fontFamily: '"Iceberg", sans-serif' }}
              >
                {headlineLines.map((line, index) => (
                  <motion.div
                    key={line}
                    className="relative block overflow-hidden"
                    initial={{ opacity: 0, y: 38 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.18 + index * 0.14,
                      ease,
                    }}
                    style={{
                      paddingBottom:
                        index === headlineLines.length - 1
                          ? "0.12em"
                          : "0.04em",
                    }}
                  >
                    <motion.span
                      className={
                        index === headlineLines.length - 1
                          ? "relative inline-block bg-gradient-to-r from-blue-300 via-cyan-200 to-white bg-clip-text text-transparent"
                          : "relative inline-block text-white"
                      }
                      style={{
                        fontSize: "clamp(3.2rem, 11vw, 4.7rem)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.035em",
                        backgroundSize:
                          index === headlineLines.length - 1
                            ? "200% 100%"
                            : undefined,
                      }}
                      animate={
                        index === headlineLines.length - 1
                          ? {
                            backgroundPosition: [
                              "0% 50%",
                              "100% 50%",
                              "0% 50%",
                            ],
                          }
                          : undefined
                      }
                      transition={
                        index === headlineLines.length - 1
                          ? {
                            duration: 6,
                            repeat: Infinity,
                            ease: "linear",
                          }
                          : undefined
                      }
                    >
                      {line}
                    </motion.span>
                  </motion.div>
                ))}
              </h1>

              {/* Description */}
              <motion.div
                className="mx-auto mt-3 max-w-[620px] sm:mt-7 lg:mx-0"
                initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.75,
                  delay: 0.55,
                  ease,
                }}
              >
                <div className="hidden sm:block mb-4 xl:-mt-4 h-px w-full bg-gradient-to-r from-blue-400/50 via-blue-400/10 to-transparent" />
                <p className="text-justify text-sm leading-7 text-white sm:text-left sm:text-[15px] sm:leading-7 md:text-base font-mono font-lighter">
                  DesFlyer delivers advanced software solutions designed
                  around your specific requirements. We build robust,
                  scalable, and user-friendly applications that improve
                  operational efficiency and support long-term growth.
                </p>
              </motion.div>

              {/* Capabilities */}
              <motion.div
                className="mt-7 sm:mt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.7,
                  ease,
                }}
              >
                <div className="mb-3 flex items-center justify-center gap-3 sm:justify-start">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/95">
                    Capabilities
                  </span>
                  <span className="h-px w-10 bg-white/10" />
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-start">                  {capabilities.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.78 + index * 0.06,
                    }}
                    whileHover={{ y: -3, scale: 1.025 }}
                    className="group relative flex min-w-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.035] px-2 py-2 backdrop-blur-sm sm:justify-start sm:px-3"                    >
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,.8)]" />

                      <span className="whitespace-nowrap text-[8px] uppercase tracking-[0.04em] text-white transition-colors group-hover:text-white/90 sm:text-[9px] sm:tracking-[0.12em]">                          {item}
                      </span>
                    </span>
                  </motion.div>
                ))}
                </div>
              </motion.div>

              {/* Buttons */}
              <motion.div
                className="mt-8 grid w-full grid-cols-2 gap-2 sm:mt-9 sm:flex sm:w-auto sm:items-center sm:justify-start sm:gap-4" animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 1,
                  ease,
                }}
              >
                {/* Portfolio */}
                <motion.button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex min-h-[52px] min-w-0 flex-1 items-center justify-between gap-2 overflow-hidden rounded-xl border border-blue-400/40 bg-blue-500/[0.10] px-2 py-2 text-left backdrop-blur-md transition-colors hover:border-blue-300/80 hover:bg-blue-500/[0.16] hover:shadow-[0_0_35px_rgba(46,111,255,.16)] sm:min-h-[58px] sm:flex-none sm:gap-5 sm:px-5 sm:py-3">
                  <span className="flex min-w-0 flex-col whitespace-nowrap">
                    <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-blue-400 sm:tracking-[0.22em]">
                      Selected Work
                    </span>
                    <span
                      className="mt-1 text-xs font-light tracking-normal text-white sm:text-base sm:tracking-wide"
                      style={{ fontFamily: '"Iceberg", sans-serif' }}
                    >
                      Explore Portfolio
                    </span>
                  </span>

                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-300/30 bg-blue-500/10 text-blue-200 transition-transform group-hover:rotate-45 sm:h-9 sm:w-9">
                    <FiArrowUpRight size={14} />
                  </span>
                </motion.button>

                {/* Let's Talk */}
                <motion.button
                  type="button"
                  onClick={openChat}
                  whileHover={{ scale: 1.025, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex min-h-[52px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-2 py-2 text-left backdrop-blur-md transition-colors hover:border-blue-300/50 hover:bg-blue-500/[0.08] sm:min-h-[58px] sm:flex-none sm:gap-3 sm:px-5 sm:py-3"                >
                  <motion.span
                    className="h-2 w-2 shrink-0 rounded-full bg-blue-400"
                    animate={{
                      scale: [1, 1.35, 1],
                      boxShadow: [
                        "0 0 4px rgba(46,111,255,.3)",
                        "0 0 14px rgba(46,111,255,.9)",
                        "0 0 4px rgba(46,111,255,.3)",
                      ],
                    }}
                    transition={{
                      duration: 1.7,
                      repeat: Infinity,
                    }}
                  />

                  <span className="flex min-w-0 flex-col whitespace-nowrap">
                    <span className="font-mono text-[8px] uppercase tracking-[0.05em] text-blue-400 sm:tracking-[0.2em]">
                      Start a Conversation
                    </span>
                    <span
                      style={{ fontFamily: '"Iceberg", sans-serif' }}
                      className="mt-1 text-xs font-medium text-white/80 transition-colors group-hover:text-white sm:text-base"
                    >
                      Let&apos;s Talk
                    </span>
                  </span>

                  <FiArrowUpRight
                    className="ml-1 hidden shrink-0 text-blue-300/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
                    size={15}
                  />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right visual */}
            <motion.div
              className="relative mx-auto hidden w-full max-w-[620px] lg:mb-0 lg:block lg:max-w-none" initial={{ opacity: 0, x: 35, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease,
              }}
            >
              <div className="relative min-h-[300px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.025] shadow-2xl shadow-black/30 sm:min-h-[380px] md:min-h-[420px] lg:min-h-[480px] xl:min-h-[540px]">
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src="/videos/n.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(46,111,255,.2), transparent 42%, rgba(0,0,0,.62))",
                  }}
                />

                <div
                  className="absolute inset-0 opacity-[0.12]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />

                {/* Logo */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center px-5 pb-3 pt-2 sm:px-8"
                  animate={{
                    y: [0, -6, 0],
                    scale: [1, 1.012, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="absolute h-44 w-56 rounded-full bg-blue-500/15 blur-3xl sm:h-64 sm:w-72" />

                  <img
                    src="/images/portfolio/wpng.webp"
                    alt="DesFlyer"
                    className="relative z-10 h-auto max-h-[150px] w-full max-w-[390px] object-contain opacity-95 sm:max-h-[210px] sm:max-w-[480px] md:max-h-[240px] lg:max-h-[290px] xl:max-h-[330px]"
                  />
                </motion.div>

                {/* Visual label */}
                <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5">
                  <FiAperture size={14} className="text-blue-300" />

                  <span className="text-[8px] uppercase tracking-[0.22em] text-white/70 sm:text-[9px]">
                    Software multiverse
                  </span>
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">
                      Creative Technology
                    </span>

                    <span className="mt-1 block text-[9px] uppercase tracking-[0.14em] text-white/75 sm:text-[10px] sm:tracking-[0.2em]">
                      Innovate{" "}
                      <span className="text-blue-300">→</span> Create{" "}
                      <span className="text-blue-300">→</span> Empower
                    </span>
                  </div>

                  {/* <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white/70">
                    <FiPlus size={14} />
                  </span> */}
                </div>
              </div>

              {/* Corner accents */}
              <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-8 w-8 border-l border-t border-blue-400/60" />

              <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-8 w-8 border-r border-t border-blue-400/60" />

              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-8 w-8 border-b border-l border-blue-400/60" />

              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-8 w-8 border-b border-r border-blue-400/60" />

              <motion.span
                className="pointer-events-none absolute -right-3 top-[24%] text-blue-300/70"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              >
                <FiPlus size={16} />
              </motion.span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}




