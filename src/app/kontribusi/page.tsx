"use client";

import { Trash2, Truck, Leaf } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", value: 20 },
  { name: "Feb", value: 60 },
  { name: "Mar", value: 40 },
  { name: "Apr", value: 15 },
  { name: "Mei", value: 30 },
];

export default function RingkasanPage() {
  return (
    <div className="bg-lime-400 min-h-screen mt-6">
      {/* Konten */}
      <div className="bg-white rounded-t-2xl p-4">
        <div className="w-12 h-1 bg-gray-300 mx-auto mb-4 rounded-full" />
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-black p-2">Ringkasan</h2>
          <select className="text-sm border-2 rounded-full px-4 py-2 text-black border-gray-400 font-semibold">
            <option>Minggu ini</option>
            <option>Bulan ini</option>
            <option>Tahun ini</option>
            <option>Tahun ini</option>
          </select>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="border rounded-xl p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Total Berat sampah</p>
                <p className="text-xl font-bold text-black">0 Kg</p>
              </div>
              <Trash2
                className="bg-lime-200 rounded-full p-1 text-black w-9 h-9 mt-7"
                size={10}
              />
            </div>
          </div>
          <div className="border rounded-xl p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Distribusi</p>
                <p className="text-xl font-bold text-black mt-4">0 Kg</p>
              </div>
              <Truck
                className="bg-lime-200 rounded-full p-1 text-black w-9 h-9 mt-7"
                size={24}
              />
            </div>
          </div>
          <div className="col-span-2 border rounded-xl p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Penghematan karbon</p>
                <p className="text-xl font-bold text-black">82 Kg CO₂</p>
              </div>
              <Leaf
                className="bg-lime-200 rounded-full p-1 text-black w-9 h-9 mt-7"
                size={24}
              />
            </div>
          </div>
        </div>

        {/* Grafik Setoran Sampah */}
        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-sm text-black">
              Progres setoran sampah
            </p>
            <select className="text-sm font-semibold border rounded-full px-2 py-1 text-black">
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <p className="text-xs text-gray-500 mb-4">
            *tekan kurva untuk mengetahui berapa kg yang telah bank sampah
            setorkan
          </p>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#D9F99D"
                radius={[6, 6, 0, 0]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
