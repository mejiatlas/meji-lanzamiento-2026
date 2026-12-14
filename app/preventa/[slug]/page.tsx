
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const WHATSAPP = "528137082982";

const editions: Record<
  string,
  { name: string; description: string; number: string }
> = {
  "que-no-te-cargue-la-tacita": {
    name: "Que no te cargue la tacita",
    description:
      "Una edición especial MEJI está por llegar. Escríbenos directamente para conocer los detalles y solicitarla en preventa.",
    number: "001",
  },
  "la-joteria": {
    name: "La Jotería",
    description:
      "Una edición irreverente para jugar, reír y compartir. Escríbenos y solicita información para participar en la preventa.",
    number: "002",
  },
};

export default async function PreventaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = editions[slug];

  if (!edition) {
    return (
      <main className="min-h-screen bg-[#050505] px-6 py-32 text-white">
        <h1 className="text-4xl font-black">Edición no encontrada</h1>
        <Link
          className="mt-8 inline-block text-[#ff5c8a]"
          href="/tienda"
        >
          Volver a MEJI
        </Link>
      </main>
    );
  }

  const message = `Hola MEJI. Me interesa la edición ${edition.name}. Quiero información para realizar mi pedido de preventa.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <section className="flex min-h-[78vh] items-center px-6 py-32 md:px-10">
        <div className="mx-auto w-full max-w-5xl">
          <Link
            href="/tienda"
            className="text-xs uppercase tracking-[0.3em] text-white/45 transition hover:text-[#ff5c8a]"
          >
            ← Volver a la tienda
          </Link>

          <p className="mt-16 text-xs uppercase tracking-[0.5em] text-[#ff5c8a]">
            MEJI · Preventa especial {edition.number}
          </p>

          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.95] md:text-8xl">
            {edition.name}
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/55 md:text-2xl">
            {edition.description}
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#ff5c8a] px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:scale-[1.03]"
            >
              Solicitar por WhatsApp ↗
            </a>

            <Link
              href="/tienda"
              className="rounded-full border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/60 hover:text-white"
            >
              Ver otras ediciones
            </Link>
          </div>

          <p className="mt-6 max-w-xl text-xs leading-6 text-white/30">
            Tu solicitud será atendida directamente por MEJI.
            El envío del mensaje no confirma un apartado ni constituye
            un pago.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
