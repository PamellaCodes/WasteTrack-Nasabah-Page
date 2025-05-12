"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Plus, MoveLeft } from "lucide-react";

export default function PenyetoranSampah() {
  const [entries, setEntries] = useState([{ jenis: "/", berat: "/" }]);

  const handleAddEntry = () => {
    setEntries([...entries, { jenis: "/", berat: "/" }]);
  };

  return (
    <div className="min-h-screen p-6 bg-white">
      {/* Tombol kembali ke halaman sortir */}
      <Link
        href="/distribusi"
        className="flex items-center text-black font-semibold text-lg mb-4"
      >
        <MoveLeft className="w-5 h-5 mr-3" />
        Penyetoran sampah
      </Link>

      {entries.map((entry, index) => (
        <div
          key={index}
          className="mb-4 p-4 border border-gray-300 rounded-2xl"
        >
          <label className="block text-base font-bold mb-1 text-black">
            Jenis sampah
          </label>
          <Select>
            <SelectTrigger className="w-full rounded-xl border-gray-300">
              <SelectValue placeholder="Sampah PET" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PET">Sampah PET</SelectItem>
              <SelectItem value="Organik">Sampah Organik</SelectItem>
              <SelectItem value="Kaca">Sampah Kaca</SelectItem>
            </SelectContent>
          </Select>

          <label className="block text-base font-bold mt-4 mb-1 text-black">
            Berat sampah
          </label>
          <Input
            placeholder="Masukan berat sampah"
            className="rounded-xl border-gray-300 h-12"
          />
        </div>
      ))}

      {/* Tombol tambah */}
      <button
        onClick={handleAddEntry}
        className="w-full border-2 border-dashed border-gray-300 py-4 rounded-xl flex items-center justify-center mb-6"
      >
        <Plus className="w-5 h-5" />
      </button>

      <div className="flex justify-between gap-4">
        <Button
          variant="outline"
          className="w-40 border-black text-black font-semibold py-5 rounded-2xl"
        >
          Batalkan
        </Button>

        <Link href="/penarikanTunai">
          <Button className="w-40 bg-lime-400 text-black font-semibold hover:bg-lime-500 py-5 rounded-2xl">
            Konfirmasi
          </Button>
        </Link>
      </div>
    </div>
  );
}
