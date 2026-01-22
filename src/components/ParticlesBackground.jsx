import Particles from "react-tsparticles";

export default function ParticlesBackground() {
  return (
    <Particles
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        particles: {
          number: { value: 50 },
          size: { value: 3 },
          color: { value: "#00ff99" },
          move: { enable: true, speed: 1 },
          links: { enable: true, distance: 150, color: "#00ff99" },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" } },
        },
      }}
    />
  );
}
