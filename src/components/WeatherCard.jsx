import React from "react";
import { motion } from "framer-motion";

const WeatherCard = ({ weather }) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Current Weather</h2>
      <p>🌡 {weather.temp_f} °F</p>
      <p>☁️ {weather.condition.text}</p>
      <p>💨 Wind: {weather.wind_mph} mph</p>
      <img src={weather.condition.icon} alt={weather.condition.text} />
    </motion.div>
  );
};

export default WeatherCard;
