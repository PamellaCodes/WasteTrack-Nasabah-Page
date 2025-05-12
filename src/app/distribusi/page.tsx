import { Trash2, UserRound, Scale, TruckElectric, Plus } from "lucide-react";
import Link from "next/link";

const aktivitas = Array(7).fill({
  title: "Sampah didistribusikan",
  jenis: "Sampah PET",
  berat: "2kg",
  tanggal: "12/03/2025",
});

const Dashboard = () => {
  return (
    <div className="bg-lime-400 min-h-screen">
      {/* Cards */}
      <div className="p-4 pt-2">
        <div className="flex gap-4 mt-5">
          <div className="flex-1 bg-white rounded-2xl p-6">
            <div className="flex ">
              <UserRound size={16} className="text-gray-500" />
              <p className="text-sm text-gray-600">Total nasabah</p>
            </div>
            <p className="text-xl font-bold text-black">18 Orang</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-6">
            <div className="flex gap-3">
              <Trash2 size={16} className="text-gray-500" />
              <p className="text-sm text-gray-600">Total sampah</p>
            </div>
            <p className="text-xl font-bold text-black">68 Kg</p>
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-t-2xl p-4">
        <div className="w-12 h-1 bg-gray-300 mx-auto mb-4 rounded-full" />
        <input
          type="text"
          placeholder="cari nasabah"
          className="w-full p-3.5 rounded-full text-sm placeholder:text-gray-400 border-2 border-gray-400 mb-4"
        />

        <div className="flex justify-between items-center mb-3">
          <p className="text-sm font-semibold text-black p-1 mb-0.5">
            Distribusi
          </p>
          <select className="text-sm border-2 rounded-full px-4 py-2 text-black border-gray-400 font-semibold">
            <option>Minggu ini</option>
            <option>Bulan ini</option>
          </select>
        </div>

        {/* List Aktivitas */}
        <div className="space-y-3">
          {aktivitas.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center rounded-lg p-2"
            >
              <div className="flex items-center gap-3">
                <div className="bg-lime-200 p-2 rounded-full">
                  <TruckElectric size={18} className="text-black" />
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-black">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.jenis}</p>
                </div>
              </div>
              <div className="text-righ text-gray-600">
                <div className="flex justify-end gap-2">
                  <p className="font-semibold text-black text-sm">
                    {item.berat}
                  </p>
                  <Scale size={16} className="text-black" />
                </div>

                <div className="flex items-center text-xs gap-1 justify-end">
                  <span>{item.tanggal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link href="/tambahDataDistribusi">
          <button className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-lime-400 text-black px-6 py-3 rounded-full flex items-center gap-2 shadow-lg font-semibold whitespace-nowrap">
            <div className="bg-white w-6 h-6 rounded-full flex items-center justify-center">
              <Plus size={16} />
            </div>
            Tambahkan data sampah
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
