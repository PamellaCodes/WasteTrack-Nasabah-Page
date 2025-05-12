import React from "react";
import { FileDown, QrCode } from "lucide-react";
import Link from "next/link";

const Dashboard = () => {
  const nasabahList = Array(7).fill({
    name: "Pamella",
    address: "Jl. Moch. Yunus No.53, RT.07/RW.08, ",
    points: "23.908pts",
    balance: "Rp 23.000",
  });

  return (
    <div className="min-h-screen bg-lime-400">
      <div className="bg-white rounded-2xl p-6 m-4 py-8 flex justify-between items-center mb-5">
        <div>
          <h2 className="text-sm font-light text-black">Total Nasabah</h2>
          <p className="text-2xl font-semibold text-black">0 Orang</p>
        </div>
        <button className="bg-black text-white text-sm px-5 py-3 rounded-full flex items-center gap-2">
          Export ke excel
          <FileDown size={16} />
        </button>
      </div>

      <div className="bg-white rounded-t-2xl">
        <div className="p-4 rounded-[20px] pt-6">
          <input
            type="text"
            placeholder="Cari nasabah"
            className="w-full p-3.5 rounded-full text-sm placeholder:text-gray-400 border-2 border-gray-400"
          />
        </div>
        <div>
          <p className="text-base font-semibold text-black px-6">
            List Nasabah
          </p>
        </div>

        {/* List nasabah */}
        <div className="bg-white px-3 py-3 rounded-t-2xl">
          {nasabahList.map((nasabah, index) => (
            <div key={index} className="flex space-x-3 border-b py-2 ">
              <img
                className="w-15 h-15 rounded-full object-cover border-2 border-gray-400"
                src="/"
                alt="Profile pict"
              />
              <div className="flex flex-col mt-0">
                <p className="font-semibold text-black">{nasabah.name}</p>
                <p className="text-sm text-gray-500">{nasabah.address}</p>
              </div>

              <div className="break-normal ">
                <p className="text-sm text-gray-400">{nasabah.points}</p>
                <p className="text-sm text-gray-400">{nasabah.balance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link href="/">
        <button className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-lime-400 text-black px-6 py-3 rounded-full flex items-center gap-2 shadow-lg font-semibold whitespace-nowrap">
          <div className="bg-white w-6 h-6 rounded-full flex items-center justify-center">
            <QrCode size={16} />
          </div>
          Scan QR
        </button>
      </Link>
    </div>
  );
};

export default Dashboard;
