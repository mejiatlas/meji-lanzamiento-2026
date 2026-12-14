import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default async function ColeccionNoDisponible() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <section className="flex min-h-[75vh] items-center px-6 py-32 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-[#ff5c8a]">MEJI · Archivo en preparación</p>
          <h1 className="mt-8 text-5xl font-black md:text-7xl">Próximamente.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/55">Esta colección todavía no está disponible para compra. Estamos preparando cada detalle para su lanzamiento.</p>
          <Link href="/tienda" className="mt-10 inline-flex rounded-full border border-white/25 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition hover:border-[#ff5c8a] hover:text-[#ff5c8a]">Volver a la tienda</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
