import React from "react";
import Link from "next/link";
import { Plus, FileDown } from "lucide-react";

const dataSampah = [
  { jenis: "Sampah PET", berat: "12kg" },
  { jenis: "Sampah Organik", berat: "25kg" },
  { jenis: "Sampah PET", berat: "12kg" },
];

const Sortir = () => {
  return (
    <div className="bg-lime-400 min-h-screen relative">
      {/* Total Sampah & Export */}
      <div className="bg-white rounded-2xl p-6 m-4 py-8 flex justify-between items-center mb-5 ">
        <div>
          <p className="text-sm text-black">Total sampah</p>
          <p className="text-2xl font-bold text-black">0 Kg</p>
        </div>
        <button className="bg-black text-white text-sm px-5 py-3 rounded-full flex items-center gap-2">
          Export ke excel
          <FileDown size={16} />
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-t-2xl p-4 min-h-[calc(100vh-160px)] pb-20">
        <div className="w-12 h-1 bg-gray-300 mx-auto mb-4 rounded-full" />
        <input
          type="text"
          placeholder="cari sampah"
          className="w-full p-3.5 rounded-full text-sm placeholder:text-gray-400 border-2 border-gray-400 mb-4"
        />

        {/* Table */}
        <p className="text-sm font-semibold text-black mb-2">Data sampah</p>
        <table className="w-full border border-gray-300 text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border border-gray-300 text-black">
                Jenis Sampah
              </th>
              <th className="p-2 border border-gray-300 text-black">Berat</th>
            </tr>
          </thead>
          <tbody>
            {dataSampah.map((item, idx) => (
              <tr key={idx}>
                <td className="p-2 border border-gray-300 text-black">
                  {item.jenis}
                </td>
                <td className="p-2 border border-gray-300 text-black">
                  {item.berat}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Button Tambah */}
      <Link href="/tambahDataSampah">
        <button className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-lime-400 text-black px-6 py-3 rounded-full flex items-center gap-2 shadow-lg font-semibold whitespace-nowrap">
          <div className="bg-white w-6 h-6 rounded-full flex items-center justify-center">
            <Plus size={16} />
          </div>
          Tambahkan data sampah
        </button>
      </Link>
    </div>
  );
};

export default Sortir;
