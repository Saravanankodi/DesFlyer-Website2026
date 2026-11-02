
import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FiCamera, FiCameraOff, FiActivity, FiEye } from "react-icons/fi";

import useMotionTracking from "../hooks/useMotionTracking";
import AvatarScene from "../components/ai-twin/AvatarScene";

export default function AITwin() {
  const [cameraEnabled, setCameraEnabled] = useState(false);

  const {
    videoRef,
    motion,
    tracking,
    error,
    stopTracking,
  } = useMotionTracking(cameraEnabled);

  const toggleCamera = () => {
    if (cameraEnabled) {
      stopTracking();
      setCameraEnabled(false);
    } else {
      setCameraEnabled(true);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#05070A] px-4 pb-12 pt-28 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        <header className="mb-8 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-[#65D9FF]">
            DESFLYER / PERSONAL AI
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Your <span className="text-[#65D9FF]">AI Twin</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            A digital character that observes your facial movements
            and responds with natural expressions in real time.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* 3D AVATAR */}

          <section className="relative min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#111C2A] to-[#080B12]">

            <div className="absolute left-5 top-5 z-10">
              <span className="rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-gray-300 backdrop-blur">
                <FiActivity className="mr-2 inline text-[#65D9FF]" />
                {tracking ? "Live tracking" : "Standby mode"}
              </span>
            </div>

            <div className="absolute inset-0">
              <AvatarScene motion={motion} />
            </div>

            {!tracking && (
              <div className="pointer-events-none absolute inset-x-0 bottom-8 text-center">
                <p className="text-xs tracking-widest text-gray-500">
                  ENABLE CAMERA TO INTERACT
                </p>
              </div>
            )}

          </section>

          {/* CONTROL PANEL */}

          <aside className="space-y-5">

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <h2 className="mb-5 text-lg font-semibold">
                Tracking Controls
              </h2>

              <button
                onClick={toggleCamera}
                className={`flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-semibold transition ${
                  cameraEnabled
                    ? "bg-red-500/15 text-red-300 hover:bg-red-500/25"
                    : "bg-[#2E6FFF] text-white hover:bg-blue-500"
                }`}
              >
                {cameraEnabled ? <FiCameraOff /> : <FiCamera />}
                {cameraEnabled ? "Stop Camera" : "Start Camera"}
              </button>

              {error && (
                <p className="mt-4 text-sm leading-6 text-red-300">
                  {error}
                </p>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm text-gray-400">
                  Camera status
                </span>
                <span className={tracking ? "text-green-400" : "text-gray-500"}>
                  {tracking ? "Connected" : "Disconnected"}
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                <FiEye className="text-[#65D9FF]" />
                Live Reactions
              </h2>

              <div className="space-y-5">
                <Reaction
                  label="Head movement"
                  value={`${Math.round(Math.abs(motion.headX) * 100)}%`}
                />

                <Reaction
                  label="Smile detection"
                  value={`${Math.round(motion.smile * 100)}%`}
                />

                <Reaction
                  label="Eye blink"
                  value={`${Math.round(motion.blink * 100)}%`}
                />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    Looking forward
                  </span>
                  <span className="text-sm text-[#65D9FF]">
                    {motion.looking ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#65D9FF]/15 bg-[#65D9FF]/[0.05] p-4">
              <p className="text-xs leading-6 text-gray-400">
                Camera processing runs in your browser. This starter
                does not record or upload webcam video.
              </p>
            </div>

            {/* Hidden camera input */}
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="absolute h-px w-px opacity-0"
            />

          </aside>
        </div>
      </div>
    </main>
  );
}

function Reaction({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="text-[#65D9FF]">{value}</span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <Motion.div
          className="h-full rounded-full bg-[#65D9FF]"
          initial={{ width: 0 }}
          animate={{ width: value }}
          transition={{ duration: 0.2 }}
        />
      </div>
    </div>
  );
}
