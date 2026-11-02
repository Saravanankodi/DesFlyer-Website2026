
import { useCallback, useEffect, useRef, useState } from "react";
import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

export default function useMotionTracking(enabled = true) {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const frameRef = useRef(null);

  const [tracking, setTracking] = useState(false);
  const [error, setError] = useState("");
  const [motion, setMotion] = useState({
    headX: 0,
    headY: 0,
    smile: 0,
    blink: 0,
    looking: false,
  });

  const stopTracking = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    landmarkerRef.current?.close();
    landmarkerRef.current = null;

    setTracking(false);
  }, []);

  useEffect(() => {
    if (!enabled) {
      stopTracking();
      return;
    }

    let active = true;

    async function startTracking() {
      try {
        setError("");

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
          audio: false,
        });

        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (!videoRef.current) return;

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        const landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFaceBlendshapes: true,
        });

        if (!active) {
          landmarker.close();
          return;
        }

        landmarkerRef.current = landmarker;
        setTracking(true);

        const detect = () => {
          if (!active || !videoRef.current || !landmarkerRef.current) return;

          const video = videoRef.current;

          if (video.readyState >= 2) {
            const result = landmarkerRef.current.detectForVideo(
              video,
              performance.now()
            );

            const landmarks = result.faceLandmarks?.[0];
            const categories = result.faceBlendshapes?.[0]?.categories || [];

            if (landmarks?.length) {
              const nose = landmarks[1];
              const leftEye = landmarks[33];
              const rightEye = landmarks[263];

              const getScore = (name) =>
                categories.find((item) => item.categoryName === name)?.score || 0;

              const smile = Math.max(
                getScore("mouthSmileLeft"),
                getScore("mouthSmileRight")
              );

              const blink = Math.max(
                getScore("eyeBlinkLeft"),
                getScore("eyeBlinkRight")
              );

              setMotion({
                headX: (nose.x - 0.5) * 2,
                headY: (nose.y - 0.5) * 2,
                smile,
                blink,
                looking: Math.abs(nose.x - 0.5) < 0.2,
              });
            }
          }

          frameRef.current = requestAnimationFrame(detect);
        };

        detect();
      } catch (err) {
        console.error("Face tracking error:", err);
        setError(
          err.name === "NotAllowedError"
            ? "Camera permission was denied. Allow camera access to start tracking."
            : "Unable to start face tracking. Check your camera and try again."
        );
        stopTracking();
      }
    }

    startTracking();

    return () => {
      active = false;
      stopTracking();
    };
  }, [enabled, stopTracking]);

  return {
    videoRef,
    motion,
    tracking,
    error,
    stopTracking,
  };
}
