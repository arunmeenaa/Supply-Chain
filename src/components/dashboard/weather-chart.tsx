"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { Cloud, Sun, CloudRain } from "lucide-react";

// Mock weather data for past 15 days
const weatherData = [
  {
    date: "Jan 10",
    temperature: 22,
    humidity: 65,
    precipitation: 0,
    condition: "sunny",
  },
  {
    date: "Jan 11",
    temperature: 24,
    humidity: 70,
    precipitation: 2,
    condition: "cloudy",
  },
  {
    date: "Jan 12",
    temperature: 19,
    humidity: 85,
    precipitation: 15,
    condition: "rainy",
  },
  {
    date: "Jan 13",
    temperature: 21,
    humidity: 75,
    precipitation: 8,
    condition: "cloudy",
  },
  {
    date: "Jan 14",
    temperature: 26,
    humidity: 60,
    precipitation: 0,
    condition: "sunny",
  },
  {
    date: "Jan 15",
    temperature: 28,
    humidity: 55,
    precipitation: 0,
    condition: "sunny",
  },
  {
    date: "Jan 16",
    temperature: 25,
    humidity: 68,
    precipitation: 3,
    condition: "cloudy",
  },
  {
    date: "Jan 17",
    temperature: 23,
    humidity: 72,
    precipitation: 12,
    condition: "rainy",
  },
  {
    date: "Jan 18",
    temperature: 20,
    humidity: 80,
    precipitation: 18,
    condition: "rainy",
  },
  {
    date: "Jan 19",
    temperature: 22,
    humidity: 75,
    precipitation: 5,
    condition: "cloudy",
  },
  {
    date: "Jan 20",
    temperature: 27,
    humidity: 58,
    precipitation: 0,
    condition: "sunny",
  },
  {
    date: "Jan 21",
    temperature: 29,
    humidity: 52,
    precipitation: 0,
    condition: "sunny",
  },
  {
    date: "Jan 22",
    temperature: 26,
    humidity: 65,
    precipitation: 1,
    condition: "cloudy",
  },
  {
    date: "Jan 23",
    temperature: 24,
    humidity: 70,
    precipitation: 7,
    condition: "cloudy",
  },
  {
    date: "Jan 24",
    temperature: 21,
    humidity: 78,
    precipitation: 14,
    condition: "rainy",
  },
];

const chartConfig = {
  temperature: {
    label: "Temperature (°C)",
    color: "var(--chart-1)",
  },
  humidity: {
    label: "Humidity (%)",
    color: "var(--chart-2)",
  },
  precipitation: {
    label: "Precipitation (mm)",
    color: "var(--chart-3)",
  },
} satisfies Record<string, { label: string; color: string }>;

const CustomTooltipContent = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Date
            </span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex flex-col">
              <span className="text-[0.70rem] uppercase text-muted-foreground">
                {entry.dataKey === "temperature"
                  ? "Temperature (°C)"
                  : entry.dataKey === "humidity"
                  ? "Humidity (%)"
                  : "Precipitation (mm)"}
              </span>
              <span className="font-bold" style={{ color: entry.color }}>
                {entry.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const getWeatherIcon = (condition: string) => {
  switch (condition) {
    case "sunny":
      return <Sun className="h-4 w-4 text-yellow-500" />;
    case "cloudy":
      return <Cloud className="h-4 w-4 text-gray-500" />;
    case "rainy":
      return <CloudRain className="h-4 w-4 text-blue-500" />;
    default:
      return <Sun className="h-4 w-4" />;
  }
};
export function WeatherChart() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Cloud className="h-5 w-5" />
            Temperature & Humidity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <LineChart
              data={weatherData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <ChartTooltip content={<CustomTooltipContent />} />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--chart-1)", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--chart-2)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <CloudRain className="h-5 w-5" />
            Precipitation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <AreaChart
              data={weatherData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <ChartTooltip content={<CustomTooltipContent />} />
              <Area
                type="monotone"
                dataKey="precipitation"
                stroke="var(--chart-3)"
                fill="var(--chart-3)"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
