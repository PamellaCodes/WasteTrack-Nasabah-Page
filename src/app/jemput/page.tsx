import React from "react";
import Navbar from "../components/navbar";
import { exportPages } from "next/dist/export/worker";

const Jemput = () => {
  const requests = Array(6).fill({
    name: "Nasauramecca Nour Haqqanshah",
    address:
      "Jl. Moch. Yunus No.53, RT.07/RW.08, Pasir Kaliki, Kecamatan Cicendo 43521",
  });

  return (
    <div className="bg-white rounded-t-2xl mt-6">
      <div className="p-4 rounded-[20px] pt-6">
        <input
          type="text"
          placeholder="Cari nasabah"
          className="w-full p-3.5 rounded-full text-sm placeholder:text-gray-400 border-2 border-gray-400"
        />
      </div>
      <div>
        <p className="text-base font-semibold text-black px-6">Minta Jemput</p>
      </div>

      {/* List jemput */}
      <div className="bg-white px-3 py-3 rounded-t-2xl">
        {requests.map((user, index) => (
          <div key={index} className="border-b py-3">
            <div className="flex space-x-4">
              <img
                className="w-23 h-14 rounded-full object-cover border-2 border-gray-400"
                src="/"
                alt="Profile pict"
              />
              <div className=" ">
                <p className="font-semibold text-black">{user.name}</p>
                <p className="text-sm text-gray-500">{user.address}</p>
              </div>
            </div>

            <div className="flex gap-2 mt-2 ml-18">
              <button className="border-lime-400 border-2 px-10 py-1.5 rounded-full text-black font-normal">
                Tolak
              </button>
              <button className="bg-lime-400 px-10 py-1.5 rounded-full text-black">
                Jemput
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jemput;
