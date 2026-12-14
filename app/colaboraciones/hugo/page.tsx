
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const editions = [
  {
    number: "001",
    name: "Que no te cargue la tacita",
    description:
      "Una edición especial para quienes saben que los mejores recuerdos también tienen sentido del humor.",
    slug: "que-no-te-cargue-la-tacita",
    label: "Edición especial",
  },
  {
    number: "002",
    name: "La Jotería",
    description:
      "Una edición irreverente para jugar, reír y compartir. Una nueva forma de coleccionar recuerdos.",
    slug: "la-joteria",
    label: "Edición especial",
  },
];

export default function HugoPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* HERO */}
      <section className="px-6 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.45em] text-[#ff5c8a]">
            Colaboración Especial
          </p>

          <h1 className="mt-6 text-5xl font-black leading-none md:text-8xl">
            HUGO × MEJI
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/60">
            Una colección construida desde recuerdos, cultura popular,
            irreverencia y nostalgia. Una colaboración que celebra
            personajes que han dejado huella.
          </p>
        </div>
      </section>

      {/* IMAGEN PRINCIPAL */}
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10">
          <Image
            src="/images/collections/hugo.jpg"
            alt="Hugo Blanquet x MEJI"
            width={1600}
            height={1000}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </section>

      {/* EDICIONES ESPECIALES */}
      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="text-xs uppercase tracking-[0.45em] text-[#ff5c8a]">
              Hugo × MEJI
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">
              Ediciones especiales
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/50">
              Dos proyectos especiales que ya puedes conocer.
              Descubre cada edición y solicita información de preventa.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {editions.map((edition, index) => (
              <Link
                key={edition.slug}
                href={`/preventa/${edition.slug}`}
                className="group relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0b0b] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#ff5c8a]/70 hover:shadow-[0_0_50px_rgba(255,92,138,0.12)] md:p-12"
              >
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl transition duration-700 group-hover:scale-125 ${
                    index === 0
                      ? "bg-[#ff5c8a]/10"
                      : "bg-purple-500/10"
                  }`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#ff5c8a]">
                      {edition.label}
                    </span>

                    <span className="text-sm tracking-[0.3em] text-white/30">
                      {edition.number}
                    </span>
                  </div>

                  <h3 className="mt-16 max-w-lg text-4xl font-black leading-tight md:text-5xl">
                    {edition.name}
                  </h3>

                  <p className="mt-6 max-w-md text-base leading-7 text-white/50">
                    {edition.description}
                  </p>
                </div>

                <div className="relative z-10 mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff5c8a]">
                    Conocer edición
                  </span>

                  <span className="text-2xl text-white/50 transition duration-300 group-hover:translate-x-2 group-hover:text-[#ff5c8a]">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section className="border-t border-white/10 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs uppercase tracking-[0.45em] text-[#ff5c8a]">
            MEJI · Archivamos recuerdos
          </p>

          <h2 className="mt-7 text-3xl font-black md:text-5xl">
            No son tendencias.
            <br />
            Son recuerdos que permanecen.
          </h2>
        </div>
      </section>

      <Footer />
    </main>
  );
}
