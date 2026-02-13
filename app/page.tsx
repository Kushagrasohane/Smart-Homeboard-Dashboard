"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DeviceProps = {
  title: string;
};

export default function Page() {
  const [energyData, setEnergyData] = useState<any[]>([]);

  // Real-time fetch every 3 seconds
  useEffect(() => {
    fetchEnergy();
    const interval = setInterval(fetchEnergy, 3000);
    return () => clearInterval(interval);
  }, []);

  async function fetchEnergy() {
    const res = await fetch("/api/energy");
    const data = await res.json();
    setEnergyData(data);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="md:w-64 bg-gray-900 p-6">
        <h1 className="text-2xl font-bold">Smart Home</h1>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 space-y-8">

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-semibold"
        >
          Live Dashboard
        </motion.h2>

        {/* Devices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Device title="Lights" />
          <Device title="AC" />
          <Device title="Security" />
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gray-900 p-6 rounded-xl h-64"
        >
          <h3 className="mb-4 text-lg font-semibold">Real-Time Energy</h3>

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={energyData}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

      </main>
    </div>
  );
}

function Device({ title }: DeviceProps) {
  const [on, setOn] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900 rounded-xl p-6 shadow-xl flex justify-between items-center"
    >
      <p className="text-lg">{title}</p>

      <button
        onClick={() => setOn(!on)}
        className={`w-14 h-8 flex items-center rounded-full p-1 transition ${
          on ? "bg-green-500" : "bg-gray-600"
        }`}
      >
        <div
          className={`bg-white w-6 h-6 rounded-full transition transform ${
            on ? "translate-x-6" : ""
          }`}
        />
      </button>
    </motion.div>
  );
}
