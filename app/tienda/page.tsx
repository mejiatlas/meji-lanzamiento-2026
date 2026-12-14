import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const collections = [
  { id: "domingos", name: "Domingos en Casa", description: "Los pequeños rituales que terminaron convirtiéndose en recuerdos.", image: "/images/collections/domingos.jpg" },
  { id: "mundo-rosa", name: "Mundo Rosa", description: "Porque a veces el mundo se ve mejor en rosa.", image: "/images/archives/mundo-rosa/hero.png" },
  { id: "macuahuilt", name: "Macuahuitl", description: "México, nuestras raíces y la historia que llevamos en la piel.", image: "/images/archives/macuahuitl/hero.jpg" },
  { id: "fauna", name: "Fauna", description: "Historias, instintos y compañeros que forman parte de nuestra vida.", image: "/images/archives/fauna/hero.jpeg" },
  { id: "dioses", name: "Dioses", description: "Grandes poderes, pequeñas travesuras. La mitología mexicana en versión mini.", image: "/images/archives/dioses/hero.jpg" },
  { id: "complemento", name: "Complemento", description: "Diseños que se complementan para contar una historia.", image: "/images/archives/complemento/hero.png" },
  { id: "sin-pedigree", name: "Sin Pedigree", description: "No tienen pedigree. Tienen historia.", image: "/images/archives/sin-pedigree/hero.jpeg" },
  { id: "artesanias", name: "Artesanías", description: "Antes jugábamos con las manos.", image: "/images/archives/artesanias/hero.jpeg" },
];

const preventas = [
  { slug: "que-no-te-cargue-la-tacita", name: "Que no te cargue la tacita", eyebrow: "Preventa especial", description: "Una edición especial está por llegar. Sé de los primeros en solicitarla." },
  { slug: "la-joteria", name: "La Jotería", eyebrow: "Preventa especial", description: "Una edición irreverente, hecha para jugar, reír y recordar. Solicita información de preventa." },
];

export default function TiendaPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <section className="px-6 pb-16 pt-36 md:px-10 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.55em] text-[#ff5c8a]">Tienda MEJI</p>
          <h1 className="mt-8 max-w-5xl text-6xl font-black leading-[0.9] md:text-8xl">Estamos<br /><span className="text-[#ff5c8a]">preparando</span><br />algo especial.</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-white/55 md:text-2xl">Nuestros archivos están en preparación. Muy pronto podrás vestirlos. Mientras tanto, hay dos ediciones especiales que ya puedes consultar en preventa.</p>
        </div>
      </section>

      <section className="border-y border-white/10 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.45em] text-[#ff5c8a]">Ediciones especiales</p>
          <h2 className="mt-4 text-4xl font-black md:text-5xl">Preventa abierta</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {preventas.map((item, index) => (
              <Link key={item.slug} href={`/preventa/${item.slug}`} className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[2rem] border border-[#ff5c8a]/40 bg-[#100b0e] p-8 transition hover:border-[#ff5c8a] hover:bg-[#170d12] md:p-10">
                <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-[#ff5c8a]/10 transition group-hover:scale-110" />
                <div className="relative"><p className="text-xs uppercase tracking-[0.4em] text-[#ff5c8a]">{item.eyebrow} · 0{index+1}</p><h3 className="mt-6 max-w-lg text-4xl font-black leading-tight md:text-5xl">{item.name}</h3><p className="mt-5 max-w-md leading-7 text-white/55">{item.description}</p></div>
                <span className="relative mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-[#ff5c8a]">Conocer preventa <span className="transition group-hover:translate-x-2">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10"><p className="text-xs uppercase tracking-[0.45em] text-white/35">Los archivos</p><h2 className="mt-3 text-4xl font-black md:text-5xl">Todas las colecciones</h2><p className="mt-4 text-white/45">Estamos preparando cada lanzamiento. Estas colecciones estarán disponibles próximamente.</p></div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <article key={collection.id} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#090909]">
                <div className="relative aspect-[4/5] grayscale">
                  <Image src={collection.image} alt={collection.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-65" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35"><span className="rounded-full border border-white/50 bg-black/60 px-5 py-3 text-xs font-bold uppercase tracking-[0.3em]">Próximamente</span></div>
                </div>
                <div className="p-6"><h3 className="text-2xl font-black">{collection.name}</h3><p className="mt-3 text-sm leading-6 text-white/45">{collection.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
