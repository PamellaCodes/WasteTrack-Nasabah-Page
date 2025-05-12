import Image from "next/image";
import Navbar from "./components/navbar";
import Dashboard from "./dashboard/page";
import Jemput from "./jemput/page";
import Penarikan from "./penarikan/page";
import Sortir from "./sortir/page";
import Histori from "./histori/page";
import Distribusi from "./distribusi/page";
import Kontribusi from "./kontribusi/page";
import TambahDataSampah from "./tambahDataSampah/page";
import PenarikanTunai from "./penarikanTunai/page";
import NotaSetoran from "./notaSetoran/page";
import Pengaturan from "./pengaturan/page";

export default function Home() {
  return (
    <>
      <Navbar />
      <Dashboard />
      <Jemput />
      <Penarikan />
      <Sortir />
      <Histori />
      <Distribusi />
      <Kontribusi />
      <TambahDataSampah />
      <PenarikanTunai />
      <NotaSetoran />
      <Pengaturan />
    </>
  );
}
