"use client";

import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";

export default function PenarikanTunai() {
  return (
    <div className="min-h-screen p-6 bg-white flex flex-col justify-between">
      <div>
        <Link
          href="/tambahDataSampah"
          className="flex items-center text-black font-semibold text-lg mb-4"
        >
          <MoveLeft className="w-5 h-5 mr-3" />
          Penarikan tunai
        </Link>

        <label className="block text-base font-bold text-black mb-2 mt-6">
          Jumlah point
        </label>
        <Input
          placeholder="Masukan jumlah point yang mau ditukar"
          className="rounded-xl border-gray-300 h-12"
        />
      </div>

      <div className="flex justify-between gap-4 mt-6">
        <Button
          variant="outline"
          className="w-40 border-black text-black font-semibold py-5 rounded-2xl"
        >
          Batalkan
        </Button>
        <Link href="/notaSetoran">
          <Button className="w-40 bg-lime-400 text-black font-semibold hover:bg-lime-500 py-5 rounded-2xl">
            Konfirmasi
          </Button>
        </Link>
      </div>
    </div>
  );
}
