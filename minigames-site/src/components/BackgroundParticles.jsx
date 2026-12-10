import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useReducedMotion } from "motion/react";

async function initializeParticles(engine) {
  await loadSlim(engine);
}

const options = {
  fullScreen: { enable: false },
  fpsLimit: 30,
  detectRetina: false,
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
  particles: {
    number: { value: 45, density: { enable: true } },
    color: { value: ["#68b8e0", "#72c6a0"] },
    shape: { type: "circle" },
    opacity: { value: { min: 0.4, max: 0.8 } },
    size: { value: { min: 1.5, max: 3 } },
    links: { enable: false },
    move: { enable: true, speed: 0.35, outModes: { default: "out" } },
  },
};

const reducedMotionOptions = {
  ...options,
  particles: { ...options.particles, move: { ...options.particles.move, enable: false } },
};

export default function BackgroundParticles() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="background-particles" aria-hidden="true">
      <ParticlesProvider init={initializeParticles}>
        <Particles id="background-particles" options={reduceMotion ? reducedMotionOptions : options} />
      </ParticlesProvider>
    </div>
  );
}
