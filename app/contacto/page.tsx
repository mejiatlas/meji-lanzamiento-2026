"use client";

import Link from "next/link";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactoPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050505] px-6 pb-24 pt-32 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-pink-400">
              MEJI
            </p>

            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Contacto
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Estamos para ayudarte con tu pedido, productos, envíos y
              cualquier duda relacionada con MEJI.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-sm uppercase tracking-[0.2em] text-pink-400">
                Atención
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-white">
                Hablemos
              </h2>

              <p className="mt-4 leading-7 text-white/60">
                Si tienes dudas sobre un producto, tu pedido, envíos, cambios,
                devoluciones o cualquier asunto relacionado con MEJI, puedes
                comunicarte con nosotros.
              </p>

              <div className="mt-7 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Correo
                  </p>

                  <a
                    href="mailto:hola@meji.mx"
                    className="mt-1 inline-block text-pink-400 hover:text-pink-300"
                  >
                    hola@meji.mx
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Teléfono
                  </p>

                  <a
                    href="tel:8137082982"
                    className="mt-1 inline-block text-pink-400 hover:text-pink-300"
                  >
                    813 708 2982
                  </a>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-sm uppercase tracking-[0.2em] text-pink-400">
                Pedidos
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-white">
                ¿Necesitas ayuda?
              </h2>

              <p className="mt-4 leading-7 text-white/60">
                Para consultar o dar seguimiento a un pedido, ten a la mano tu
                número de pedido.
              </p>

              <p className="mt-4 leading-7 text-white/60">
                Si necesitas reportar un problema con un producto o envío,
                incluye fotografías cuando sean necesarias.
              </p>
            </section>
          </div>

          <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-sm uppercase tracking-[0.2em] text-pink-400">
              Información legal
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-white">
              MEJI
            </h2>

            <div className="mt-5 text-white/70">
              <p className="font-medium text-white">
                Juan Raul Martinez Sanchez
              </p>

              <p className="mt-1">RFC: MASJ800504869</p>

              <p className="mt-4">
                Retorno La Hacienda 4, Ex Hacienda Santa Teresa
                <br />
                San Andrés Cholula, Puebla, C.P. 72810
                <br />
                México
              </p>

              <p className="mt-4">
                Teléfono: 813 708 2982
              </p>

              <p className="mt-1">
                Correo:{" "}
                <a
                  href="mailto:hola@meji.mx"
                  className="text-pink-400 hover:text-pink-300"
                >
                  hola@meji.mx
                </a>
              </p>
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <h2 className="text-2xl font-semibold text-white">
              Información de la tienda
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Link
                href="/aviso-de-privacidad"
                className="rounded-2xl border border-white/10 p-5 transition hover:border-pink-400/50"
              >
                <p className="font-medium text-white">
                  Aviso de Privacidad
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Consulta cómo protegemos tus datos.
                </p>
              </Link>

              <Link
                href="/terminos-y-condiciones"
                className="rounded-2xl border border-white/10 p-5 transition hover:border-pink-400/50"
              >
                <p className="font-medium text-white">
                  Términos y Condiciones
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Conoce las condiciones de compra.
                </p>
              </Link>

              <Link
                href="/politica-de-envios"
                className="rounded-2xl border border-white/10 p-5 transition hover:border-pink-400/50"
              >
                <p className="font-medium text-white">
                  Política de Envíos
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Información sobre preparación y entrega.
                </p>
              </Link>

              <Link
                href="/cambios-y-devoluciones"
                className="rounded-2xl border border-white/10 p-5 transition hover:border-pink-400/50"
              >
                <p className="font-medium text-white">
                  Cambios y Devoluciones
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Consulta el procedimiento de atención.
                </p>
              </Link>
            </div>
          </section>

          <div className="mt-14">
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-pink-400 hover:text-pink-400"
            >
              ← Volver a MEJI
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}