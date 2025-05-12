import next from "next";
import Navbar from "../components/navbar";

const Penarikan = () => {
  const requests = Array(7).fill({
    name: "Nasauramecca Nour Haqqanshah",
    points: "56.023pts",
    image: "/profile.jpg",
  });

  return (
    <div className="bg-lime-400 min-h-screen ">
      {/* Cards */}
      <div className="p-4 pt-2">
        <div className="flex gap-4 mt-5">
          <div className="flex-1 bg-white rounded-2xl p-6 ">
            <p className="text-sm text-gray-600">Total nasabah</p>
            <p className="text-xl font-bold text-black">18 Orang</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-6">
            <p className="text-sm text-gray-600">Total sampah</p>
            <p className="text-xl font-bold text-black">68 Kg</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-2xl mt-3">
        <div className="p-4 rounded-[20px] pt-6">
          <input
            type="text"
            placeholder="Cari nasabah"
            className="w-full p-3.5 rounded-full text-sm placeholder:text-gray-400 border-2 border-gray-400"
          />
        </div>
        <p className="font-semibold text-black px-6">Request Pembayaran</p>
        {requests.map((user, index) => (
          <div
            key={index}
            className="flex items-center justify-between border-b py-2"
          >
            <div className="flex items-center gap-2 px-6">
              <img
                src={user.image}
                alt="profile"
                className="w-15 h-15 rounded-full object-cover border-2 border-gray-400"
              />
              <div>
                <p className="text-sm font-bold truncate w-40 text-black ">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500">{user.points}</p>
              </div>
            </div>
            <div className="mr-5">
              <button className="bg-lime-400 text-black px-4 py-2 rounded-full text-sm font-medium">
                Bayar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Penarikan;
