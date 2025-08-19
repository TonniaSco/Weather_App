import React from "react";
import { motion } from "framer-motion";

const ForecastCard = ({ daily }) => {
  return (
    <div className="forecast-container">
      <h2 className="forecast-title">3-Day Forecast</h2>
      <div className="forecast-grid">
        {daily.map((day, index) => {
          const date = new Date(day.date);
          const formattedDate = date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          });

          return (
            <motion.div
              key={index}
              className="forecast-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.2 }}
            >
              <h3>{formattedDate}</h3>
              <img src={day.day.condition.icon} alt={day.day.condition.text} />
              <p>{day.day.condition.text}</p>
              <p>High: {day.day.maxtemp_f}°F</p>
              <p>Low: {day.day.mintemp_f}°F</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;
