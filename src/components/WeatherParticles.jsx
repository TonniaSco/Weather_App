// components/WeatherParticles.jsx
import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadAll } from "@tsparticles/all";

const WeatherParticles = ({ type = "" }) => {
  const particlesInit = useCallback(async (engine) => {
    await loadAll(engine);
  }, []);

  const getOptions = () => {
    switch (type.toLowerCase()) {
      case "snow":
        return {
          particles: {
            number: { value: 100 },
            size: { value: 5 },
            move: { direction: "bottom", speed: 1 },
            opacity: { value: 0.8 },
            shape: { type: "circle" },
          },
        };
      case "rain":
        return {
          particles: {
            number: { value: 300 },
            size: { value: { min: 1, max: 2 } },
            move: { direction: "bottom", speed: 10 },
            opacity: { value: 0.4 },
            shape: { type: "line" },
          },
        };
      case "cloud":
        return {
          particles: {
            number: { value: 50 },
            shape: { type: "circle" },
            opacity: { value: 0.1 },
            size: { value: 50 },
            move: { speed: 0.2 },
          },
        };
      default:
        return {};
    }
  };

  return <Particles id="tsparticles" init={particlesInit} options={getOptions()} />;
};

export default WeatherParticles;
