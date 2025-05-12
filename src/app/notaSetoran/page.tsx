"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MoveLeft } from "lucide-react";

export default function NotaSetoran() {
  const data = [
    { jenis: "Sampah PET", berat: "1 kg", point: "2.000pts" },
    { jenis: "Sampah PET", berat: "1 kg", point: "2.000pts" },
    { jenis: "Sampah PET", berat: "1 kg", point: "2.000pts" },
  ];

  return (
    <div className="min-h-screen p-6 bg-white flex flex-col justify-between">
      <div>
        <Link
          href="/penarikanTunai"
          className="flex items-center text-black font-semibold text-lg mb-4"
        >
          <MoveLeft className="w-5 h-5 mr-3" />
          Nota penyetoran sampah
        </Link>

        <div className="text-base text-gray-600 mt-4">
          <p className="mb-1">
            <span className="font-semibold text-black ">Nama penyetor</span>
            <br />
            Nasauramecca Nour Haqqansah Shodiqin
          </p>
          <p className="mt-4 mb-2">
            <span className="font-semibold text-black">Tanggal penyetoran</span>
            <br />
            28 Januari 2025
          </p>
        </div>

        <div className="mt-4">
          <table className="w-full text-sm text-left">
            <thead className="border-b font-semibold text-gray-600">
              <tr>
                <th className="pb-2">Jenis</th>
                <th className="pb-2">Berat</th>
                <th className="pb-2">Point</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} className="border-b last:border-none">
                  <td className="py-2">{row.jenis}</td>
                  <td>{row.berat}</td>
                  <td className="flex items-center gap-1 text-green-600 font-semibold justify-end">
                    <CheckCircle2 size={16} /> {row.point}
                  </td>
                </tr>
              ))}
              <tr className="font-semibold">
                <td className="pt-3">Total</td>
                <td className="pt-3">3 kg</td>
                <td className="pt-3 text-green-600 flex items-center gap-1 justify-end">
                  <CheckCircle2 size={16} /> 6.000pts
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-between gap-4 mt-6">
        <Button
          variant="outline"
          className="w-40 border-black text-black font-semibold py-5 rounded-2xl"
        >
          Batalkan
        </Button>
        <Link href="/pengaturan">
          <Button className="w-40 bg-lime-400 text-black font-semibold hover:bg-lime-500 py-5 rounded-2xl">
            Konfirmasi
          </Button>
        </Link>
      </div>
    </div>
  );
}
