import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
} from "react-icons/fi";

import Seo from "../lib/Seo";
import Eyebrow from "../components/ui/Eyebrow";
import CTABand from "../components/sections/CTABand";
import { services } from "../data/services";
import { useLocation } from "react-router-dom";
/* ================================================================
   HELPERS
================================================================ */

function cleanText(value) {
  if (!value) return "";

  if (Array.isArray(value)) {
    return value.map(cleanText).join(" ");
  }

  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/[{}[\]()"']/g, " ")
    .replace(/[\/_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/* ================================================================
   SERVICE ORDER
================================================================ */

const SERVICE_ORDER = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "Enterprise Software Solutions",
  "Admin Dashboards & Portals",
  "Business Automation",
  "Software Testing & QA",
  "Website Maintenance",
  "UI/UX Design",
  "Landing Pages",
  "Brand Identity",
  "Graphic Design",
  "Motion Graphics",
  "Video Editing",
  "Digital Marketing",
  "Social Media Management",
  "Content Writing & SEO",
  "Search Engine Optimization (SEO)",
  "Search Engine Marketing (SEM)",
  "Social Media Advertising",
  "Google Ads Management",
  "Email Marketing",
  "Content Marketing",
  "Influencer Marketing",
  "Online Reputation Management",
  "Lead Generation",
  "Digital Strategy & Consulting",
  "Marketing Analytics & Reporting",
  "Database Management",
  "Cloud Database Management",
  "Cloud Infrastructure Management",
  "Cloud Hosting & Deployment",
  "Cloud Server Management",
  "Cloud Storage Management",
  "Database Backup & Recovery",
  "Cloud Security Management",
  "Cloud Monitoring & Optimization",
  "Database Performance Optimization",
  "Cloud Migration & Integration",
  "Server Maintenance & Support",
];

/* ================================================================
   SERVICE CATEGORIES
================================================================ */

const SERVICE_CATEGORIES = [
  {
    id: "software-engineering",
    number: "01",
    title: "Software & Engineering",
    description:
      "Engineering reliable digital systems, applications, platforms and business infrastructure.",
    services: [
      "Custom Software Development",
      "Web Development",
      "Mobile App Development",
      "Enterprise Software Solutions",
      "Admin Dashboards & Portals",
      "Business Automation",
      "Software Testing & QA",
      "Website Maintenance",
    ],
  },
  {
    id: "uiux-creative",
    number: "02",
    title: "UI/UX & Creative Design",
    description:
      "Designing clear, distinctive and conversion-focused digital experiences and visual identities.",
    services: [
      "UI/UX Design",
      "Landing Pages",
      "Brand Identity",
      "Graphic Design",
      "Motion Graphics",
      "Video Editing",
    ],
  },
  {
    id: "digital-growth",
    number: "03",
    title: "Digital Growth & Marketing",
    description:
      "Growing brand visibility, attracting qualified audiences and turning digital engagement into measurable business results.",
    services: [
      "Digital Marketing",
      "Social Media Management",
      "Content Writing & SEO",
      "Search Engine Optimization (SEO)",
      "Search Engine Marketing (SEM)",
      "Social Media Advertising",
      "Google Ads Management",
      "Email Marketing",
      "Content Marketing",
      "Influencer Marketing",
      "Online Reputation Management",
      "Lead Generation",
      "Digital Strategy & Consulting",
      "Marketing Analytics & Reporting",
    ],
  },
  {
    id: "cloud-management",
    number: "04",
    title: "Cloud Management",
    description:
      "Managing cloud platforms, databases, servers and infrastructure for secure, scalable and dependable business operations.",
    services: [
      "Database Management",
      "Cloud Database Management",
      "Cloud Infrastructure Management",
      "Cloud Hosting & Deployment",
      "Cloud Server Management",
      "Cloud Storage Management",
      "Database Backup & Recovery",
      "Cloud Security Management",
      "Cloud Monitoring & Optimization",
      "Database Performance Optimization",
      "Cloud Migration & Integration",
      "Server Maintenance & Support",
    ],
  },
];

/* ================================================================
   FIND SERVICE
================================================================ */

function findServiceByTitle(title, sourceServices) {
  const wanted = cleanText(title);

  // Exact match first
  const exact = sourceServices.find(
    (service) => cleanText(service?.title) === wanted
  );
  if (exact) return exact;

  // Partial match, but never borrow a service that has its own card
  return sourceServices.find((service) => {
    const serviceTitle = cleanText(service?.title);
    const hasOwnCard = SERVICE_ORDER.some(
      (name) => cleanText(name) === serviceTitle
    );

    return (
      !hasOwnCard &&
      (serviceTitle.includes(wanted) || wanted.includes(serviceTitle))
    );
  });
}

/* ================================================================
   SERVICE-SPECIFIC IMAGE SYSTEM
================================================================ */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=75";

// [word in the heading, Unsplash photo id]. Order matters: first match wins.
// [word in the heading, Unsplash photo id]. One per card. Order matters: first match wins.
const TITLE_IMAGES = [
  // Software & Engineering
  ["custom software", "1461749280684-dccba630e2f6"],
  ["web development", "1498050108023-c5249f4df085"],
  ["mobile", "1512941937669-90a1b58e7e9c"],
  ["enterprise", "1497366216548-37526070297c"],
  ["dashboard", "1551288049-bebda4e38f71"],
  ["automation", "1518432031352-d6fc5c10da5a"],
  ["testing", "1516321318423-f06f85e504b3"],
  ["website maintenance", "1555066931-4365d14bab8c"],

  // UI/UX & Creative Design
  ["ui ux", "1586717791821-3f44a563fa4c"],
  ["landing", "1467232004584-a241de8bcf5d"],
  ["brand", "1561070791-2526d30994b5"],
  ["graphic design", "1626785774573-4b799315345d"],
  ["motion", "1550745165-9bc0b252726f"],
  ["video", "1574717024653-61fd2cf4d44d"],

  // Digital Growth & Marketing
  ["digital marketing", "1533750349088-cd871a92f312"],
  ["social media management", "1611162617474-5b21e879e113"],
  ["content writing", "1455390582262-044cdead277a"],
  ["search engine optimization", "1432888498266-38ffec3eaf0a"],
  ["search engine marketing", "1460925895917-afdab827c52f"],
  ["social media advertising", "1563986768609-322da13575f3"],
  ["google ads", "1573804633927-bfcbcd909acd"],
  ["email", "1596526131083-e8c633c948d2"],
  ["content marketing", "1486312338219-ce68d2c6f44d"],
  ["influencer", "1611162616305-c69b3fa7fbe0"],
  ["reputation", "1556761175-b413da4baf72"],
  ["lead", "1542744173-8e7e53415bb0"],
  ["strategy", "1553877522-43269d4ea984"],
  ["analytics", "1543286386-713bdd548da4"],

  // Cloud Management ("cloud database" must stay above "database management")
  ["cloud database", "1597852074816-d933c7d2b988"],
  ["database management", "1544383835-bda2bc66a55d"],
  ["infrastructure", "1558494949-ef010cbdcc31"],
  ["hosting", "1451187580459-43490279c0fa"],
  ["cloud server", "1484557052118-f32bd25b45b5"],
  ["storage", "1531492746076-161ca9bcad58"],
  ["backup", "1597733336794-12d05021d510"],
  ["security", "1550751827-4bd374c3f58b"],
  ["monitoring", "1551434678-e076c223a692"],
  ["performance", "1544197150-b99a580bb7a8"],
  ["migration", "1519389950473-47ba0277781c"],
  ["server maintenance", "1573164713988-8665fc963095"],
];

function getServiceImages(service) {
  const title = cleanText(service?.title);
  const match = TITLE_IMAGES.find(([word]) => title.includes(word));

  // Backup is seeded by the title, so a failed image doesn't repeat across cards
  const backup = `https://picsum.photos/seed/${encodeURIComponent(title)}/800/600`;

  return match
    ? [`https://images.unsplash.com/photo-${match[1]}?auto=format&fit=crop&w=800&q=75`, backup]
    : [backup];
}

/* ================================================================
   SERVICE IMAGE
================================================================ */

function ServiceImage({
  service,
  index,
  isActive,
}) {
  const [loaded, setLoaded] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const imageUrls = useMemo(
    () => getServiceImages(service, index),
    [service, index]
  );

  useEffect(() => {
    setLoaded(false);
    setImageIndex(0);
  }, [service, index]);

  const currentImage =
    imageUrls[imageIndex] || FALLBACK_IMAGE;

  const handleImageError = () => {
    if (imageIndex < imageUrls.length - 1) {
      setLoaded(false);
      setImageIndex((current) => current + 1);
      return;
    }

    if (currentImage !== FALLBACK_IMAGE) {
      setLoaded(false);
      setImageIndex(imageUrls.length);
    }
  };

  const finalImage =
    imageIndex >= imageUrls.length
      ? FALLBACK_IMAGE
      : currentImage;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#071326]">
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,.22),transparent_45%),linear-gradient(135deg,#071326,#020712)]
        "
      />

      {!loaded && (
        <div className="absolute inset-0 z-20 overflow-hidden">
          <motion.div
            className="
              absolute inset-y-0
              left-[-70%]
              w-[45%]
              skew-x-[-18deg]
              bg-gradient-to-r
              from-transparent
              via-white/[0.08]
              to-transparent
            "
            animate={{
              left: ["-70%", "150%"],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      )}

      <motion.img
        key={finalImage}
        src={finalImage}
        alt={
          service?.title
            ? `${service.title} service`
            : "DesFlyer service"
        }
        loading={index < 6 ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleImageError}
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={{
          opacity: loaded ? 1 : 0,
          scale: isActive ? 1 : 1.045,
        }}
        transition={{
          opacity: {
            duration: 0.55,
          },
          scale: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        className="
          absolute inset-0
          h-full w-full
          object-cover
        "
      />

      <div
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br
          from-[#020914]/55
          via-[#020914]/10
          to-[#020914]/90
        "
      />

      <div
        className="
          pointer-events-none absolute
          inset-x-0 bottom-0
          h-[75%]
          bg-gradient-to-t
          from-[#020914]
          via-[#020914]/55
          to-transparent
        "
      />

      <motion.div
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br
          from-blue-950/25
          via-transparent
          to-cyan-950/20
        "
        animate={{
          opacity: isActive
            ? [0.25, 0.5, 0.25]
            : 0.2,
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.055]
          mix-blend-overlay
          [background-image:radial-gradient(rgba(255,255,255,.55)_0.6px,transparent_0.6px)]
          [background-size:4px_4px]
        "
      />
    </div>
  );
}

/* ================================================================
   SERVICE CARD
================================================================ */

function ServiceTile({
  service,
  index,
  isActive,
  onSelect,
}) {
  const cardRef = useRef(null);

  const touchStartRef = useRef({
    x: 0,
    y: 0,
  });

  const [ripples, setRipples] = useState([]);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 220,
    damping: 22,
  });

  const rotateY = useSpring(rawRotateY, {
    stiffness: 220,
    damping: 22,
  });

  const spotlight = useMotionTemplate`
    radial-gradient(
      420px circle at ${mouseX}px ${mouseY}px,
      rgba(37,99,235,0.24),
      transparent 68%
    )
  `;

  const handleMouseMove = (event) => {
    if (shouldReduceMotion) return;

    const rect =
      cardRef.current?.getBoundingClientRect();

    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    rawRotateY.set(
      ((x / rect.width) - 0.5) *
      (isActive ? 2.5 : 6)
    );

    rawRotateX.set(
      ((y / rect.height) - 0.5) *
      (isActive ? -2.5 : -6)
    );
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleTouchStart = (event) => {
    if (!event.touches?.length) return;

    const touch = event.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleClick = (event) => {
    const rect =
      cardRef.current?.getBoundingClientRect();

    if (rect) {
      const touch =
        event.changedTouches?.[0];

      const clientX =
        event.clientX ??
        touch?.clientX ??
        rect.left + rect.width / 2;

      const clientY =
        event.clientY ??
        touch?.clientY ??
        rect.top + rect.height / 2;

      const ripple = {
        id: Date.now() + Math.random(),
        x: clientX - rect.left,
        y: clientY - rect.top,
      };

      setRipples((current) => [
        ...current,
        ripple,
      ]);

      window.setTimeout(() => {
        setRipples((current) =>
          current.filter(
            (item) => item.id !== ripple.id
          )
        );
      }, 650);
    }

    onSelect(index);
  };

  const handleTouchEnd = (event) => {
    if (!event.changedTouches?.length) return;

    const touch = event.changedTouches[0];

    const deltaX =
      touch.clientX -
      touchStartRef.current.x;

    const deltaY =
      touch.clientY -
      touchStartRef.current.y;

    if (
      Math.abs(deltaX) > 60 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      return;
    }

    handleClick(event);
  };

  return (
    <motion.button
      ref={cardRef}
      id={`service-${String(service.title)
        .toLowerCase()
        .replace(/&/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")}`}
      data-service-index={index}
      type="button"
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsHovered(true)
        onSelect(index)
      }} onMouseLeave={() => {
        setIsHovered(false);
        handleMouseLeave();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-60px",
      }}
      whileHover={
        isActive || shouldReduceMotion
          ? {}
          : { y: -5 }
      }
      whileTap={
        shouldReduceMotion
          ? {}
          : { scale: 0.98 }
      }
      transition={{
        layout: {
          duration: shouldReduceMotion
            ? 0
            : 0.8,
          ease: [0.16, 1, 0.3, 1],
        },
        opacity: {
          duration: shouldReduceMotion
            ? 0
            : 0.5,
          delay: shouldReduceMotion
            ? 0
            : index * 0.02,
          ease: "easeOut",
        },
        y: {
          duration: shouldReduceMotion
            ? 0
            : 0.6,
          delay: shouldReduceMotion
            ? 0
            : index * 0.02,
          ease: [0.16, 1, 0.3, 1],
        },
        scale: {
          duration: shouldReduceMotion
            ? 0
            : 0.2,
          ease: "easeOut",
        },
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        touchAction: "manipulation",
      }}
      className={`
        group
        relative
        min-w-0
        overflow-hidden
        rounded-2xl
        border
        text-left
        sm:rounded-3xl

        ${isActive
          ? `
              col-span-2
              row-span-2
              min-h-[300px]
              border-blue-400/45
              bg-[#07162c]
              shadow-[0_25px_90px_-25px_rgba(0,80,255,0.48)]
              max-sm:min-h-[280px]
            `
          : `
              col-span-1
              row-span-1
              min-h-[150px]
              border-white/[0.08]
              bg-[#050f20]
              shadow-[0_12px_35px_-18px_rgba(0,40,120,0.7)]
              hover:border-blue-400/30
              hover:shadow-[0_18px_50px_-18px_rgba(0,80,255,0.35)]
            `
        }
      `}
    >
      <ServiceImage
        service={service}
        index={index}
        isActive={isActive}
      />

      {/* Blur background when card is selected */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        animate={{
          backdropFilter: isActive
            ? "blur(8px)"
            : "blur(0px)",
          backgroundColor: isActive
            ? "rgba(2, 8, 23, 0.28)"
            : "rgba(2, 8, 23, 0)",
        }}
        transition={{
          duration: 0.4,
          ease: "easeOut",
        }}
      />
      <motion.div
        className="
          pointer-events-none absolute inset-0 z-[3]
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
        style={{
          background: spotlight,
        }}
      />

      {isActive && !shouldReduceMotion && (
        <>
          <motion.div
            className="
              pointer-events-none absolute
              -left-24 -top-24 z-[3]
              h-72 w-72 rounded-full
              bg-blue-500/[0.18]
              blur-[100px]
            "
            animate={{
              x: [0, 30, 0],
              y: [0, 20, 0],
              opacity: [0.35, 0.7, 0.35],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="
              pointer-events-none absolute
              -bottom-24 -right-24 z-[3]
              h-72 w-72 rounded-full
              bg-cyan-400/[0.12]
              blur-[100px]
            "
            animate={{
              x: [0, -25, 0],
              y: [0, -15, 0],
              opacity: [0.25, 0.6, 0.25],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="
              pointer-events-none absolute z-30
              rounded-full bg-blue-300/20
            "
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 12,
              height: 12,
              marginLeft: -6,
              marginTop: -6,
            }}
            initial={{
              scale: 0,
              opacity: 0.75,
            }}
            animate={{
              scale: 14,
              opacity: 0,
            }}
            transition={{
              duration: 0.65,
              ease: "easeOut",
            }}
          />
        ))}
      </AnimatePresence>

      <div
        className="
          pointer-events-none absolute
          inset-x-0 top-0 z-[4]
          h-1/2
          bg-gradient-to-b
          from-white/[0.07]
          to-transparent
        "
      />

      <span
        className="
          absolute left-4 top-4 z-10
          font-mono text-[7px]
          tracking-[0.25em]
          text-white
          sm:left-5 sm:top-5 sm:text-[8px]
        "
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {isActive && (
        <div
          className="
            pointer-events-none absolute inset-0 z-20
            rounded-2xl p-px
            sm:rounded-3xl
            [background:linear-gradient(135deg,rgba(59,130,246,0.7),transparent_35%,transparent_65%,rgba(34,211,238,0.45))]
            [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
            [-webkit-mask-composite:xor]
            [mask-composite:exclude]
          "
        />
      )}

      <AnimatePresence mode="wait">
        {isActive || isHovered ? (<motion.div
          key="active"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -8,
          }}
          transition={{
            duration: shouldReduceMotion
              ? 0
              : 0.35,
          }}
          className="
              relative z-10
              flex h-full min-h-[300px]
              flex-col justify-end
              p-5 sm:p-7 lg:p-9
            "
        >
          <div className="relative z-10">
            {/* <div
                className="
                  mb-3 flex items-center gap-2
                  font-mono text-[7px]
                  uppercase tracking-[0.25em]
                  text-blue-300/80
                  sm:text-[8px]
                "
              >
                <motion.span
                  className="
                    h-1.5 w-1.5 rounded-full
                    bg-blue-400
                    shadow-[0_0_12px_#3b82f6]
                  "
                  animate={{
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                  }}
                />

                DES / CAPABILITY /{" "}
                {String(index + 1).padStart(2, "0")}
              </div> */}
            {/* 
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 85 }}
              transition={{
                duration: shouldReduceMotion
                  ? 0
                  : 0.6,
                delay: 0.1,
              }}
              className="
                  mb-4 h-px
                  bg-gradient-to-r
                  from-blue-400
                  via-cyan-300
                  to-transparent
                "
            /> */}

            <motion.h3
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: shouldReduceMotion
                  ? 0
                  : 0.12,
                duration: shouldReduceMotion
                  ? 0
                  : 0.4,
              }}
              className="
  max-w-[850px]
  break-words
  text-[20px]
  leading-[1.1]
  tracking-[-0.02em]
  text-white
  font-iceberg
  font-thin
  sm:text-[35px]
"

            >
              {service.title}
            </motion.h3>

            <motion.p
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.2,
                duration: shouldReduceMotion ? 0 : 0.4,
              }}
              className="
    mt-3
    max-w-3xl
    break-words
    text-xs
    leading-5
    text-white
    sm:mt-4
    sm:text-sm
    sm:leading-6
    font-mono
  "
            >
              <span className="sm:hidden">
                {(service.body ||
                  service.description ||
                  service.content ||
                  "")
                  .trim()
                  .split(/\s+/)
                  .slice(0, 40)
                  .join(" ")}
              </span>

              <span className="hidden sm:inline">
                {service.body ||
                  service.description ||
                  service.content}
              </span>
            </motion.p>

            {/* {Array.isArray(service.benefits) &&
              service.benefits.length > 0 && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion
                      ? 0
                      : 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: shouldReduceMotion
                      ? 0
                      : 0.28,
                    duration: shouldReduceMotion
                      ? 0
                      : 0.4,
                  }}
                  className="
                      mt-4 flex max-w-3xl
                      flex-wrap gap-1.5
                      sm:mt-5 sm:gap-2
                      font-mono
                    "
                >
                  {service.benefits
                    .slice(0, 3)
                    .map((benefit) => (
                      <div
                        key={String(benefit)}
                        className="
                            flex min-w-0 max-w-full
                            items-center gap-1.5
                            rounded-full border
                            border-blue-300/20
                            bg-blue-500/[0.08]
                            px-2 py-1
                            backdrop-blur-md
                            sm:px-2.5 sm:py-1.5
                          "
                      >
                        <FiCheck
                          size={9}
                          className="
                              shrink-0 text-blue-300
                            "
                        />

                        <span
                          className="
                              max-w-[150px]
                              truncate text-[7px]
                              text-slate-200
                              sm:max-w-none
                              sm:text-[9px]
                            "
                        >
                          {benefit}
                        </span>
                      </div>
                    ))}
                </motion.div>
              )} */}
          </div>
        </motion.div>
        ) : (
          <motion.div
            key="inactive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              relative z-10
              flex h-full min-h-[150px]
              flex-col justify-end
              p-3 sm:p-5 lg:p-6
            "
          >
            {/* Default card title */}
            <motion.div
              animate={{
                y: isHovered ? -34 : 0,
                opacity: isHovered ? 0.22 : 1,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10"
            >
              <span
                className="
  block
  max-w-[88%]
  break-words
  text-[16px]
  font-thin
  leading-[1.15]
  text-white
  transition-colors
  duration-300
  group-hover:text-blue-200
  sm:text-[18px]
  font-iceberg
"

              >
                {service.title}
              </span>

              <div
                className="
                  mt-2 h-px w-7
                  bg-gradient-to-r
                  from-blue-400
                  to-transparent
                  transition-all duration-500
                  group-hover:w-14
                "
              />
            </motion.div>

            {/* Hover content — does not change the grid layout */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="
                    absolute inset-0 z-20
                    flex flex-col justify-end
                    bg-gradient-to-t from-[#020712]/95 via-[#020712]/55 to-transparent
                    p-3 pt-10
                    sm:p-4 sm:pt-12
                  "
                  
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_10px_#3b82f6]" />
                    <span className="font-mono text-[7px] uppercase tracking-[0.22em] text-blue-300/80 sm:text-[8px]">
                      Service / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="
  text-xs
  leading-5
  text-slate-200/85
  sm:text-xs
  sm:leading-6
">
                    {(service.body ||
                      service.description ||
                      service.content ||
                      "Digital solutions designed around your business goals.")
                      .trim()
                      .split(/\s+/)
                      .slice(0, 5)
                      .join(" ")}
                  </p>
                  {/* {Array.isArray(service.benefits) && service.benefits.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {service.benefits.slice(0, 2).map((benefit) => (
                        <span
                          key={String(benefit)}
                          className=" hidden sm:block 
  max-w-[150px]
  truncate
  text-[7px]
  text-slate-200
  sm:max-w-none
  sm:text-[9px]
"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  )} */}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {isActive && (
        <motion.div
          className="
            absolute inset-x-0 bottom-0 z-30
            h-[2px]
            origin-left
            bg-gradient-to-r
            from-blue-500
            via-cyan-300
            to-blue-600
          "
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: shouldReduceMotion
              ? 0
              : 0.7,
          }}
        />
      )}

      {!isActive && (
        <div
          className="
            pointer-events-none absolute
            inset-x-0 bottom-0 z-20
            h-px
            origin-center
            scale-x-0
            bg-gradient-to-r
            from-transparent
            via-blue-400
            to-transparent
            transition-transform duration-500
            group-hover:scale-x-100
          "
        />
      )}
    </motion.button>
  );
}

/* ================================================================
   CATEGORY HEADER
================================================================ */

function CategoryHeader({
  category,
  categoryIndex,
  itemCount,
}) {
  return (
    <motion.div
      id="services-category-heading"
      data-category-heading
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-80px",
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
    mb-5
    flex
    flex-col
    gap-5
    sm:mb-7
    md:flex-row
    md:items-end
    md:justify-between
  "
    >
      <div className="max-w-3xl">
        <div
          className="
            mb-3
            flex
            items-center
            gap-3
            font-mono
            text-[8px]
            uppercase
            tracking-[0.28em]
            text-blue-400
            sm:text-[9px]
          "
        >
          <span
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              border
              border-blue-400/25
              bg-blue-500/[0.07]
              text-blue-300
            "
          >
            {category.number}
          </span>

          <span className="h-px w-8 bg-blue-400/30" />

          <span>
            Capability Group
          </span>
        </div>

        <h3
          className="
    font-iceberg
    text-2xl
    font-normal
    leading-[0.95]
    tracking-tight
    text-white
    sm:text-3xl
    md:text-4xl
    lg:text-5xl
  "
        >
          {category.title}
        </h3>

        <p
          className="
            mt-3
            text-xs
            leading-6
            text-white
            sm:text-[17px]
            sm:leading-7
            font-mono
          "
        >
          {category.description}
        </p>
      </div>

      <div
        className="
          flex
          w-fit
          shrink-0
          items-center
          gap-3
          rounded-full
          border
          border-white/[0.07]
          bg-white/[0.025]
          px-3
          py-2
          font-mono
          text-[8px]
          uppercase
          tracking-[0.2em]
          text-slate-500
        "
      >
        <span className="text-blue-400">
          {String(itemCount).padStart(2, "0")}
        </span>

        <span>
          Services
        </span>
      </div>
    </motion.div>
  );
}

/* ================================================================
   MAIN SERVICES PAGE
================================================================ */

export default function Services() {
  const [activeIndex, setActiveIndex] =
    useState(null);

  const [viewportWidth, setViewportWidth] =
    useState(
      typeof window !== "undefined"
        ? window.innerWidth
        : 1280
    );

  const touchStartRef = useRef({
    x: 0,
    y: 0,
  });

  const allServices = useMemo(
    () => services || [],
    []
  );

  /* ==============================================================
     ORDER SERVICES
  ============================================================== */

  const orderedServices = useMemo(() => {
    const used = new Set();

    const ordered = [];

    SERVICE_ORDER.forEach((title) => {
      const service = findServiceByTitle(
        title,
        allServices
      );

      if (service) {
        ordered.push(service);
        used.add(service);
      }
    });

    /*
      If your services.js contains an additional
      service that isn't in the requested 18,
      keep it at the end rather than losing it.
    */

    allServices.forEach((service) => {
      if (!used.has(service)) {
        ordered.push(service);
      }
    });

    return ordered;
  }, [allServices]);
  const servicesWithCloudManagement = useMemo(() => {
    const additionalServices = [
      {
        title: "Database Management",
        body: "We design and maintain structured databases that keep business information accurate, organized and easy to retrieve. From data modeling and migration to access permissions and maintenance, we protect records and support applications and teams that depend on reliable information daily.",
        benefits: ["Database Design", "Data Integrity", "Routine Maintenance"],
      },
      {
        title: "Search Engine Optimization (SEO)",
        body: "We improve website visibility in organic search through keyword research, technical checks, on-page improvements and useful content. By aligning pages with search intent and monitoring results, we help relevant audiences discover your business and find clear answers across search engines.",
        benefits: ["Organic Visibility", "Keyword Strategy", "Technical SEO"],
      },
      {
        title: "Search Engine Marketing (SEM)",
        body: "We manage paid search campaigns that connect your business with people actively looking for relevant products or services. From keyword selection and ad copy to bidding and conversion tracking, we review results and refine spending to improve campaign performance online.",
        benefits: ["Paid Search", "Campaign Strategy", "Conversion Tracking"],
      },
      {
        title: "Social Media Advertising",
        body: "We create targeted social advertising campaigns that introduce your business to relevant audiences and encourage meaningful action. From audience selection and creative development to budget planning and performance monitoring, we refine campaigns to build awareness and attract enquiries effectively today.",
        benefits: ["Audience Targeting", "Ad Creative", "Campaign Optimization"],
      },
      {
        title: "Google Ads Management",
        body: "We manage Google Ads campaigns from account setup and keyword research to ad creation, bidding and conversion tracking. By reviewing search terms, budgets and results, we identify opportunities to improve relevance and efficiency, reaching potential customers when they search online.",
        benefits: ["Google Search Ads", "Budget Optimization", "Conversion Tracking"],
      },
      {
        title: "Email Marketing",
        body: "We create email campaigns that share useful updates, nurture prospective customers and maintain relationships with existing audiences. From audience segmentation and message writing to scheduled sends and automated journeys, we deliver relevant communication, track engagement and improve campaigns over time.",
        benefits: ["Email Campaigns", "Automation", "Audience Segmentation"],
      },
      {
        title: "Content Marketing",
        body: "We plan and create content that answers audience questions, communicates your expertise and supports marketing goals. Through topic research, editorial planning and channel selection, we develop articles, guides and materials that build trust and inform customers throughout their buying journey.",
        benefits: ["Content Strategy", "Brand Storytelling", "Audience Engagement"],
      },
      {
        title: "Influencer Marketing",
        body: "We connect your brand with relevant creators whose content and audiences align with your business goals. From creator research and outreach to collaboration planning and campaign coordination, we shape authentic partnerships that introduce your products or services to new communities.",
        benefits: ["Creator Research", "Campaign Coordination", "Reach & Engagement"],
      },
      {
        title: "Online Reputation Management",
        body: "We monitor how your business is discussed online and support thoughtful responses to customer feedback. By reviewing public mentions, organizing review activity and identifying concerns, we help you understand audience sentiment, address issues constructively and maintain a credible digital presence.",
        benefits: ["Review Monitoring", "Brand Sentiment", "Reputation Support"],
      },
      {
        title: "Lead Generation",
        body: "We create lead generation campaigns and conversion journeys that encourage interested people to enquire about your products or services. From audience targeting and landing pages to forms and follow-up pathways, we capture details, organize prospects and support your sales team.",
        benefits: ["Lead Capture", "Conversion Funnels", "Qualified Enquiries"],
      },
      {
        title: "Digital Strategy & Consulting",
        body: "We define a practical digital direction by reviewing your business goals, audience needs, existing channels and opportunities. Together, we identify priorities, recommend suitable technologies and outline next steps, creating a roadmap that connects online activities with business objectives and growth.",
        benefits: ["Growth Roadmap", "Channel Planning", "Strategic Guidance"],
      },
      {
        title: "Marketing Analytics & Reporting",
        body: "We measure digital marketing activity through reports showing how campaigns and channels perform. By reviewing traffic, engagement, leads and conversions, we identify patterns, explain important metrics and highlight improvement opportunities, helping your team make informed decisions about future marketing efforts.",
        benefits: ["Performance Reports", "KPI Tracking", "Data Insights"],
      },
      {
        title: "Cloud Database Management",
        body: "We configure and manage cloud databases that keep business information accessible, protected and responsive as requirements change. From platform selection and migration to permissions, backups, monitoring and performance tuning, we support data environments and provide teams with reliable information access.",
        benefits: ["Cloud Databases", "Database Security", "Backup & Monitoring"],
      },
      {
        title: "Cloud Infrastructure Management",
        body: "We plan and maintain cloud infrastructure, including computing resources, networks and environments that applications rely on. By configuring capacity, organizing resources and reviewing infrastructure health, we create foundations that adapt to workloads while supporting continuity, performance and efficient service use.",
        benefits: ["Infrastructure Setup", "Resource Management", "Scalability"],
      },
      {
        title: "Cloud Hosting & Deployment",
        body: "We configure cloud hosting environments and deployment workflows to make applications available reliably. From environment setup and release preparation to deployment checks, we streamline publishing, reduce disruption and maintain consistent delivery as your team updates features and responds to requirements.",
        benefits: ["Cloud Hosting", "Application Deployment", "Release Support"],
      },
      {
        title: "Cloud Server Management",
        body: "We manage cloud servers through configuration, routine updates, access controls and health checks. By monitoring resource usage, investigating issues and maintaining server settings, we keep hosted systems stable and available while supporting applications and services that depend on reliable infrastructure.",
        benefits: ["Server Configuration", "Updates", "Server Reliability"],
      },
      {
        title: "Cloud Storage Management",
        body: "We organize cloud storage so business files and application data remain accessible, protected and manageable. Through storage planning, permission settings, capacity reviews and lifecycle policies, we help teams use resources efficiently, maintain appropriate access and support availability as requirements change.",
        benefits: ["Storage Planning", "Access Control", "Data Availability"],
      },
      {
        title: "Database Backup & Recovery",
        body: "We establish database backup routines and recovery procedures to protect business information. By planning backup frequency, checking stored copies and documenting restoration steps, we help teams prepare for data loss or service disruption, making it easier to restore data confidently.",
        benefits: ["Scheduled Backups", "Recovery Planning", "Data Protection"],
      },
      {
        title: "Cloud Security Management",
        body: "We strengthen cloud environments by reviewing configurations, managing access and applying security controls. From identity permissions and encryption settings to vulnerability checks and ongoing monitoring, we reduce exposure, protect resources and support safer use of cloud services across business operations.",
        benefits: ["Access Management", "Security Reviews", "Risk Reduction"],
      },
      {
        title: "Cloud Monitoring & Optimization",
        body: "We monitor cloud and application health to understand resource usage, availability and performance. By reviewing alerts, investigating behavior and identifying inefficient workloads, we help teams address issues early, adjust configurations and use resources effectively while keeping services dependable for users.",
        benefits: ["Health Monitoring", "Performance Insights", "Resource Optimization"],
      },
      {
        title: "Database Performance Optimization",
        body: "We improve database performance by examining queries, indexes, data structures and workload patterns. Through analysis and careful tuning, we reduce unnecessary processing, improve response times and use resources efficiently, supporting applications that need reliable information access as data grows steadily.",
        benefits: ["Query Optimization", "Indexing", "Performance Analysis"],
      },
      {
        title: "Cloud Migration & Integration",
        body: "We plan cloud migrations that move applications, databases and business information into suitable environments. By assessing systems, preparing data, coordinating integrations and checking workloads after migration, we make transitions manageable while keeping connected services aligned with requirements.",
        benefits: ["Migration Planning", "System Integration", "Transition Support"],
      },
      {
        title: "Server Maintenance & Support",
        body: "We support server environments with routine maintenance,  troubleshooting and configuration checks. By monitoring system health, investigating technical issues and maintaining clear operational practices, we reduce interruptions and keep essential services dependable when server problems affect daily business activities.",
        benefits: ["Routine Maintenance", "Troubleshooting", "Technical Support"],
      },
    ];

    const available = [...orderedServices];
    additionalServices.forEach((item) => {
      const exists = available.some(
        (service) => cleanText(service?.title) === cleanText(item.title)
      );
      if (!exists) available.push({ ...item, description: item.body });
    });
    return available;
  }, [orderedServices]);

  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const timer = window.setTimeout(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(id);

      if (!target) return;

      const index = Number(target.dataset.serviceIndex);

      if (Number.isInteger(index)) {
        setActiveIndex(index);
      }

      target.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [location.hash, orderedServices, setActiveIndex]);;
  /* ==============================================================
     BUILD CATEGORY DATA
  ============================================================== */

  const groupedServices = useMemo(() => {
    return SERVICE_CATEGORIES.map(
      (category) => {
        const categoryServices =
          category.services
            .map((title) =>
              findServiceByTitle(
                title,
                servicesWithCloudManagement
              )
            )
            .filter(Boolean);

        return {
          ...category,
          services: categoryServices,
        };
      }
    );
  }, [servicesWithCloudManagement]);

  const totalServiceCount = groupedServices.reduce(
    (total, category) => total + category.services.length,
    0
  );

  /* ==============================================================
     GLOBAL INDEX
  ============================================================== */

  const getGlobalIndex = (
    categoryIndex,
    serviceIndex
  ) => {
    let index = 0;

    for (
      let i = 0;
      i < categoryIndex;
      i += 1
    ) {
      index +=
        groupedServices[i]?.services?.length ||
        0;
    }

    return index + serviceIndex;
  };

  /* ==============================================================
     RESIZE
  ============================================================== */

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    handleResize();

    window.addEventListener(
      "resize",
      handleResize,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  /* ==============================================================
     RESET SCROLL
  ============================================================== */

  useLayoutEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const previousRestoration =
      window.history.scrollRestoration;

    try {
      window.history.scrollRestoration =
        "manual";
    } catch { }

    const scrollTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    };

    scrollTop();

    const frame =
      window.requestAnimationFrame(() => {
        scrollTop();

        window.setTimeout(
          scrollTop,
          0
        );
      });

    return () => {
      window.cancelAnimationFrame(frame);

      try {
        window.history.scrollRestoration =
          previousRestoration;
      } catch { }
    };
  }, []);

  /* ==============================================================
     SELECT
  ============================================================== */

  const selectService = (index) => {
    if (!totalServiceCount) return;

    setActiveIndex(index);
  };

  /* ==============================================================
     NEXT
  ============================================================== */

  const nextService = () => {
    if (!totalServiceCount) return;

    setActiveIndex((current) => {
      if (current === null) {
        return 0;
      }

      return current >=
        totalServiceCount - 1
        ? 0
        : current + 1;
    });
  };

  /* ==============================================================
     PREVIOUS
  ============================================================== */

  const previousService = () => {
    if (!totalServiceCount) return;

    setActiveIndex((current) => {
      if (current === null) {
        return totalServiceCount - 1;
      }

      return current === 0
        ? totalServiceCount - 1
        : current - 1;
    });
  };

  /* ==============================================================
     KEYBOARD
  ============================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }

      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown"
      ) {
        event.preventDefault();
        nextService();
      }

      if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp"
      ) {
        event.preventDefault();
        previousService();
      }

      if (event.key === "Escape") {
        setActiveIndex(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [totalServiceCount]);

  /* ==============================================================
     GRID SWIPE
  ============================================================== */

  const handleGridTouchStart = (event) => {
    if (!event.touches?.length) return;

    const touch = event.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleGridTouchEnd = (event) => {
    if (!event.changedTouches?.length) {
      return;
    }

    const touch = event.changedTouches[0];

    const deltaX =
      touch.clientX -
      touchStartRef.current.x;

    const deltaY =
      touch.clientY -
      touchStartRef.current.y;

    if (
      Math.abs(deltaX) < 60 ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX < 0) {
      nextService();
    } else {
      previousService();
    }
  };

  /* ==============================================================
     SCROLL TO SERVICES
  ============================================================== */

  const scrollToServices = () => {
    const grid =
      document.getElementById(
        "services-grid"
      );

    if (!grid) return;

    grid.scrollIntoView({
      behavior: "smooth",
      block:
        viewportWidth < 768
          ? "start"
          : "center",
    });
  };

  if (!totalServiceCount) {
    return null;
  }
  const handleAllServicesClick = () => {
    const heading = document.getElementById(
      "services-category-heading"
    );

    if (!heading) return;

    const navbarOffset = 90;

    const targetPosition =
      heading.getBoundingClientRect().top +
      window.scrollY -
      navbarOffset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };
  return (
    <>
      <Seo
        title="Services"
        description="Custom software, web, mobile app development, UI/UX design, branding, AI, digital marketing and digital experiences from DesFlyer."
        path="/services"
      />

      {/* ==========================================================
          HERO
      ========================================================== */}

      <section
        className="
          relative
          min-h-[82svh]
          overflow-hidden
          bg-[#020712]
          px-4
          pb-12
          pt-24
          text-white
          sm:px-6
          sm:pt-28
          lg:px-10
          lg:pb-16
          lg:pt-24
        "
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/portfolio/ser.webp"
            alt="DesFlyer Services"
            className="
              absolute inset-0
              h-full w-full
              scale-[1.02]
              object-cover
              object-[30%_center]
              blur-[3px]
              sm:object-center
              sm:blur-0
            "
          />

          <div
            className="
              absolute inset-x-0 bottom-0
              h-10
              bg-gradient-to-t
              from-[#05070c]
              to-transparent
            "
          />

          <div
            className="
              absolute inset-0
              bg-gradient-to-r
              from-[#020712]/90
              via-[#020712]/55
              to-[#020712]/25
              lg:from-[#020712]/82
              lg:via-[#020712]/40
              lg:to-transparent
            "
          />

          <motion.div
            className="
              absolute left-[-10%]
              top-[15%]
              h-px
              w-[55%]
              rotate-[-12deg]
              bg-gradient-to-r
              from-transparent
              via-blue-400/50
              to-transparent
            "
            animate={{
              x: [
                "-10%",
                "100%",
                "-10%",
              ],
              opacity: [
                0.1,
                0.8,
                0.1,
              ],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div
          className="
            relative z-10
            mx-auto
            flex
            min-h-[calc(82svh-7rem)]
            max-w-[1400px]
            items-center
            max-sm:justify-center
            max-sm:text-center
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              relative
              w-full
              max-w-[760px]
              max-sm:mx-auto
              max-sm:max-w-[390px]
              max-sm:pl-0
              sm:-left-14
              lg:ml-8
              xl:ml-14
            "
          >
            <div
              className="
                absolute
                -left-8
                top-0
                hidden
                h-full
                w-px
                bg-gradient-to-b
                from-transparent
                via-blue-500/60
                to-transparent
                lg:block
              "
            />

            <div className="max-sm:flex max-sm:justify-center mt-5">
              <Eyebrow>
                What We Do
              </Eyebrow>
            </div>

            <div
              className="
                relative
                mt-5
                max-sm:mt-4
              "
            >
              <motion.div
                className="
                  pointer-events-none
                  absolute
                  top-1/2
                  h-[200px]
                  w-[430px]
                  -translate-y-1/2
                  rounded-full
                  bg-blue-500/[0.09]
                  blur-[90px]
                  sm:h-[280px]
                  sm:w-[620px]
                  sm:blur-[120px]
                  max-sm:left-1/2
                  max-sm:-translate-x-1/2
                  max-sm:w-[300px]
                "
                animate={{
                  scale: [
                    0.9,
                    1.08,
                    0.9,
                  ],
                  opacity: [
                    0.15,
                    0.35,
                    0.15,
                  ],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <h1
                className="
                  relative
                  max-w-[760px]
                  text-3xl
                  font-thin
                  leading-[0.88]
                  tracking-tight
                  max-sm:text-[3rem]
                  max-sm:leading-[0.9]
                  sm:text-5xl
                  md:text-6xl
                  lg:text-[4.8rem]
                  xl:text-[5.2rem]
                  font-iceberg
                "

              >
                Make your brand
                <br />

                <motion.span
                  className="
                    inline-block
                    bg-gradient-to-r
                    from-blue-400
                    via-cyan-300
                    to-white
                    bg-clip-text
                    text-transparent
                  "
                  animate={{
                    backgroundPosition: [
                      "0% 50%",
                      "100% 50%",
                      "0% 50%",
                    ],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize:
                      "200% 200%",
                  }}
                >
                  impossible to ignore.
                </motion.span>
              </h1>

              <motion.div
                initial={{
                  width: 0,
                  opacity: 0,
                }}
                animate={{
                  width: 160,
                  opacity: 1,
                }}
                transition={{
                  delay: 0.7,
                  duration: 0.8,
                }}
                className="
                  mt-5
                  h-px
                  bg-gradient-to-r
                  from-blue-500
                  via-cyan-300
                  to-transparent
                  max-sm:mx-auto
                  max-sm:mt-4
                "
              />
            </div>

            <p
              className="
                mt-6
                max-w-xl
                text-xs
                leading-6
                text-white
                max-sm:mx-auto
                max-sm:mt-4
                max-sm:max-w-[340px]
                max-sm:text-[11px]
                max-sm:leading-5
                sm:text-sm
                sm:leading-7
                md:text-base
                font-mono
                text-justify
              "
            >
              We combine technology, design, and strategy to create scalable, practical, and user-friendly digital solutions tailored to the needs of individuals, startups, and organizations.

            </p>

            <div
              className="
                mt-5
                flex
                flex-wrap
                gap-2
                max-sm:mt-4
                max-sm:justify-center
                max-sm:gap-1.5
              "
            >
              {[
                "Web",
                "Mobile",

                "Product",
                "Brand",
                "UI / UX",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay:
                      0.45 +
                      index * 0.08,
                  }}
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-blue-400/15
                    bg-[#06152a]/75
                    px-3
                    py-1.5
                    backdrop-blur-md
                    max-sm:px-2.5
                    max-sm:py-1
                  "
                >
                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      bg-blue-400
                      shadow-[0_0_8px_#3b82f6]
                    "
                  />

                  <span
                    className="
                      font-mono
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-white
                    "
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <div
              className="
                mt-5
                font-mono
                text-[9px]
                uppercase
                tracking-[0.2em]
                text-white/80
                max-sm:mt-4
                sm:text-[10px]
              "
            >
              <span className="text-blue-400">
                {totalServiceCount}
              </span>{" "}
              services / click any tile
            </div>

            <div
              className="
                max-sm:flex
                max-sm:justify-center
              "
            >

              <motion.button
                type="button"
                onClick={handleAllServicesClick}
                whileHover={{
                  scale: 1.03,
                  x: 4,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                    group
                    relative
                    mt-6
                    overflow-hidden
                    rounded-xl
                    border
                    border-blue-500/30
                    bg-blue-500/[0.07]
                    px-4
                    py-3
                    backdrop-blur-md
                    transition-all
                    duration-500
                    hover:border-blue-400/70
                    hover:bg-blue-500/20
                    hover:shadow-[0_0_40px_rgba(37,99,235,0.18)]
                    max-sm:mt-4
                    max-sm:px-4
                    max-sm:py-2.5
                    sm:px-6
                    sm:py-3.5
                  "
              >
                <motion.span
                  className="
                      absolute
                      inset-y-0
                      left-[-100%]
                      w-[60%]
                      skew-x-[-20deg]
                      bg-gradient-to-r
                      from-transparent
                      via-white/[0.14]
                      to-transparent
                    "
                  animate={{
                    left: [
                      "-100%",
                      "140%",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                />

                <span
                  className="
                      relative z-10
                      flex items-center
                      gap-4
                      max-sm:gap-3
                      sm:gap-6
                    "
                >
                  <span className="flex flex-col items-start">
                    <span
                      className="
                          font-mono
                          text-[10px]
                          uppercase
                          tracking-[0.28em]
                          text-blue-400
                        "
                    >
                      Explore
                    </span>

                    <span
                      className="
                          mt-0.5
                          text-md
                          font-semibold
                          tracking-wide
                          text-white
                          max-sm:text-sm
                        "
                      style={{
                        fontFamily:
                          '"Chakra Petch", sans-serif',
                      }}
                    >
                      All{" "}
                      {totalServiceCount}{" "}
                      Services
                    </span>
                  </span>

                  <span
                    className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-blue-400/30
                        bg-blue-500/10
                        text-blue-400
                        max-sm:h-8
                        max-sm:w-8
                      "
                  >
                    <FiArrowUpRight
                      size={15}
                    />
                  </span>
                </span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          SERVICES
      ========================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-[#030914]
          px-3
          pb-14
          pt-10
          text-white
          sm:px-6
          sm:pb-18
          sm:pt-12
          lg:px-8
          lg:pb-20
          lg:pt-16
        "
      >
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(rgba(96,165,250,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.5)_1px,transparent_1px)]
            [background-size:64px_64px]
          "
        />

        <motion.div
          className="
            pointer-events-none
            absolute
            left-[-10%]
            top-[20%]
            h-[450px]
            w-[450px]
            rounded-full
            bg-blue-600/[0.05]
            blur-[130px]
          "
          animate={{
            x: [0, 80, 0],
            y: [0, -40, 0],
            opacity: [
              0.3,
              0.6,
              0.3,
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="
            pointer-events-none
            absolute
            right-[-10%]
            top-[55%]
            h-[420px]
            w-[420px]
            rounded-full
            bg-cyan-500/[0.04]
            blur-[120px]
          "
          animate={{
            x: [0, -70, 0],
            y: [0, 50, 0],
            opacity: [
              0.25,
              0.55,
              0.25,
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div
          className="
            relative
            mx-auto
            max-w-[1400px]
          "
          id="exp"
        >
          {/* ======================================================
              MAIN HEADER
          ====================================================== */}

          {/* <div
            className="
              flex
              flex-col
              gap-6
              lg:flex-row
              lg:items-end
              lg:justify-between
            "
          >
            <div className="max-w-3xl">
              <Eyebrow>
                Our Capabilities
              </Eyebrow>

              <motion.h2
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="
                  mt-4
                  max-w-3xl
                  bg-gradient-to-r
                  from-white
                  via-blue-300
                  to-blue-500
                  bg-clip-text
                  text-3xl
                  font-semibold
                  leading-[0.94]
                  tracking-[-0.05em]
                  text-transparent
                  sm:text-4xl
                  md:text-5xl
                  lg:text-6xl
                "
                style={{
                  fontFamily:
                    '"Chakra Petch", sans-serif',
                }}
              >
                Build Beyond the Expected
              </motion.h2>

              <p
                className="
                  mt-5
                  max-w-2xl
                  text-xs
                  leading-6
                  text-slate-400
                  sm:text-sm
                  sm:leading-7
                  md:text-base
                "
              >
                Explore our complete range of
                digital capabilities. Select any
                service to discover how we turn
                ideas into powerful, scalable,
                and meaningful digital experiences.
              </p>
            </div>

            <div
              className="
                flex
                w-fit
                items-center
                gap-2
                rounded-full
                border
                border-blue-400/10
                bg-blue-500/[0.03]
                px-3
                py-1.5
                font-mono
                text-[8px]
                uppercase
                tracking-[0.2em]
                text-slate-500
              "
            >
              <motion.span
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-blue-400
                "
                animate={{
                  opacity: [
                    1,
                    0.35,
                    1,
                  ],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              />

              <span className="sm:hidden">
                Tap to explore
              </span>

              <span className="hidden sm:inline">
                Click to explore
              </span>
            </div>
          </div> */}

          {/* ======================================================
              THREE SERVICE GROUPS
          ====================================================== */}

          <LayoutGroup>
            <div
              id="services-grid"
              onTouchStart={
                handleGridTouchStart
              }
              onTouchEnd={
                handleGridTouchEnd
              }
              className="
                mt-8
                space-y-10
                sm:mt-10
                sm:space-y-12
                lg:mt-12
                lg:space-y-14
              "
            >
              {groupedServices.map(
                (
                  category,
                  categoryIndex
                ) => {
                  if (
                    !category.services.length
                  ) {
                    return null;
                  }

                  return (
                    <section
                      key={category.id}
                      id={category.id}
                      className="
                        relative
                        scroll-mt-24
                      "
                    >
                      {/* CATEGORY DIVIDER */}

                      {categoryIndex > 0 && (
                        <div
                          className="
                            pointer-events-none
                            mb-8
                            h-px
                            w-full
                            bg-gradient-to-r
                            from-transparent
                            via-blue-400/15
                            to-transparent
                            sm:mb-10
                          "
                        />
                      )}

                      <CategoryHeader
                        category={
                          category
                        }
                        categoryIndex={
                          categoryIndex
                        }
                        itemCount={
                          category.services
                            .length
                        }
                      />

                      {/* CATEGORY GRID */}

                      <div
                        className="
                          grid
                          auto-rows-[150px]
                          grid-cols-2
                          gap-2
                          sm:auto-rows-[155px]
                          sm:grid-cols-4
                          sm:gap-3
                          lg:auto-rows-[165px]
                          lg:grid-cols-6
                        "
                      >
                        {category.services.map(
                          (
                            service,
                            serviceIndex
                          ) => {
                            const globalIndex =
                              getGlobalIndex(
                                categoryIndex,
                                serviceIndex
                              );

                            return (
                              <ServiceTile
                                key={
                                  service.slug ||
                                  `service-${globalIndex}`
                                }
                                service={
                                  service
                                }
                                index={
                                  globalIndex
                                }
                                isActive={
                                  globalIndex ===
                                  activeIndex
                                }
                                onSelect={
                                  selectService
                                }
                              />
                            );
                          }
                        )}
                      </div>
                    </section>
                  );
                }
              )}
            </div>
          </LayoutGroup>

          {/* MOBILE HINT */}

          <div
            className="
              mt-5
              flex
              justify-center
              sm:hidden
            "
          />

          {/* ======================================================
              NAVIGATION
          ====================================================== */}

          <div
            className="
              mt-7
              flex
              items-center
              justify-between
              border-t
              border-white/[0.06]
              pt-5
              sm:mt-9
            "
          >
            {/* <div
              className="
                min-w-0
                max-w-[65%]
                font-mono
                text-[7px]
                uppercase
                tracking-[0.22em]
                text-slate-600
                sm:text-[8px]
              "
            >
              Selected

              <span
                className="
                  ml-1
                  inline-block
                  max-w-[150px]
                  truncate
                  align-bottom
                  text-blue-400
                  sm:ml-2
                  sm:max-w-[300px]
                "
              >
                {activeIndex === null
                  ? "NONE"
                  : orderedServices[
                      activeIndex
                    ]?.title}
              </span>
            </div> */}

            {/* <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={
                  previousService
                }
                aria-label="Previous service"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-blue-400/15
                  bg-blue-500/[0.04]
                  text-slate-400
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-blue-500/10
                  hover:text-blue-300
                  active:scale-90
                "
              >
                <FiChevronLeft
                  size={16}
                />
              </button>

              <button
                type="button"
                onClick={
                  nextService
                }
                aria-label="Next service"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-blue-400/15
                  bg-blue-500/[0.04]
                  text-slate-400
                  transition-all
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-blue-500/10
                  hover:text-blue-300
                  active:scale-90
                "
              >
                <FiChevronRight
                  size={16}
                />
              </button>
            </div> */}
          </div>
        </div>
      </section>

      {/* ==========================================================
          CTA
      ========================================================== */}

      <CTABand />

      {/* ==========================================================
          GLOBAL STYLES
      ========================================================== */}

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

          html {
            scroll-behavior: smooth;
          }

          body {
            overflow-x: hidden;
          }

          button {
            -webkit-tap-highlight-color: transparent;
          }

          img {
            user-select: none;
          }

          @media (max-width: 640px) {
            html {
              scroll-behavior: smooth;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              scroll-behavior: auto !important;
            }
          }
        `}
      </style>
    </>
  );
}