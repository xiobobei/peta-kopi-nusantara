import React, { useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

export default function RadarChartComponent({ profilRasa, darkMode }) {
  const data = useMemo(
    () =>
      Object.entries(profilRasa).map(([key, value]) => ({
        subject: key,
        value,
        fullMark: 10,
      })),
    [profilRasa]
  );

  const gridColor = darkMode ? '#3a3329' : '#d8c7ad';
  const textColor = darkMode ? '#d6ccb9' : '#51483c';
  const radarStroke = darkMode ? '#e9b46d' : '#8a4c20';
  const radarFill = darkMode ? '#c47a2c' : '#3f6f4e';

  return (
    <ResponsiveContainer width="100%" height={230}>
      <RadarChart cx="50%" cy="50%" outerRadius="72%" data={data}>
        <PolarGrid stroke={gridColor} radialLines />
        <PolarAngleAxis
          dataKey="subject"
          tick={{
            fill: textColor,
            fontSize: 11,
            fontWeight: 800,
          }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 10]}
          tick={false}
          axisLine={false}
        />
        <Radar
          name="Profil Rasa"
          dataKey="value"
          stroke={radarStroke}
          strokeWidth={2.4}
          fill={radarFill}
          fillOpacity={0.22}
          animationDuration={500}
          animationEasing="ease-out"
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
