"use client";

import {
  Pencil,
  Home,
  Trash2,
  Truck,
  Globe,
  Settings,
  MoveLeft,
} from "lucide-react";
import Link from "next/link";

export default function Profilku() {
  return (
    <div className="min-h-screen bg-white px-6 py-4">
      <Link
        href="/dashboard"
        className="flex items-center text-black font-semibold text-lg mb-4"
      >
        <MoveLeft className="w-5 h-5 mr-3" />
        Profilku
      </Link>

      {/* Profile Info */}
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 rounded-full bg-red-400 flex items-center justify-center text-white text-lg font-semibold">
          M
        </div>
        <div className="ml-4">
          <p className="text-sm font-semibold text-black">
            Bank sampah Mojus 08
          </p>
          <p className="text-sm text-gray-500">bankmojus08@gmail.com</p>
        </div>
        <div className="ml-auto">
          <Pencil size={20} className="text-gray-500" />
        </div>
      </div>

      {/* Account Section */}
      <p className="text-sm text-black font-medium mb-3">Account</p>

      <div className="flex flex-col space-y-4">
        <Item icon={<Home size={18} />} label="Alamatku" />
        <Item icon={<Trash2 size={18} />} label="Sampah" />
        <Item icon={<Truck size={18} />} label="Penjemputan" />
        <Item icon={<Globe size={18} />} label="Bahasa" />
        <Item icon={<Settings size={18} />} label="Pengaturan akun" />
      </div>
    </div>
  );
}

// Reusable item component
function Item({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center justify-between text-sm text-gray-700">
      <div className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-xl text-gray-400">›</span>
    </button>
  );
}
