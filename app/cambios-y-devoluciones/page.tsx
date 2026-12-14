"use client";

import Link from "next/link";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CambiosYDevolucionesPage() {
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
              Cambios y Devoluciones
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Información sobre cancelaciones, cambios, devoluciones y atención
              de productos con incidencias.
            </p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-white/75">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Datos de MEJI
              </h2>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="font-semibold text-white">MEJI</p>

                <p className="mt-2 text-white/70">
                  Juan Raul Martinez Sanchez
                </p>

                <p className="mt-1 text-white/70">
                  RFC: MASJ800504869
                </p>

                <p className="mt-4 text-white/70">
                  Retorno La Hacienda 4, Ex Hacienda Santa Teresa
                  <br />
                  San Andrés Cholula, Puebla, C.P. 72810
                  <br />
                  México
                </p>

                <p className="mt-4 text-white/70">
                  Teléfono: 813 708 2982
                </p>

                <p className="mt-1">
                  <a
                    href="mailto:hola@meji.mx"
                    className="text-pink-400 hover:text-pink-300"
                  >
                    hola@meji.mx
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                2. Antes de solicitar un cambio o devolución
              </h2>

              <p>
                Para solicitar atención relacionada con un pedido, recomendamos
                conservar:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Número de pedido.</li>
                <li>Comprobante de compra.</li>
                <li>Fotografías del producto cuando exista un defecto o daño.</li>
                <li>Información de la persona que realizó la compra.</li>
                <li>Descripción del motivo de la solicitud.</li>
              </ul>

              <p className="mt-4">
                Las solicitudes deberán enviarse a{" "}
                <a
                  href="mailto:hola@meji.mx"
                  className="text-pink-400 hover:text-pink-300"
                >
                  hola@meji.mx
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. Derecho de revocación
              </h2>

              <p>
                En las operaciones en las que resulte aplicable el derecho de
                revocación previsto por la legislación mexicana, la persona
                consumidora podrá revocar su consentimiento dentro del plazo
                establecido por la Ley Federal de Protección al Consumidor.
              </p>

              <p className="mt-4">
                Cuando resulte aplicable, el ejercicio de este derecho se
                realizará conforme a los requisitos y plazos establecidos por la
                legislación vigente.
              </p>

              <p className="mt-4">
                Cuando la revocación resulte procedente, la operación quedará
                sin efectos y MEJI realizará el reintegro correspondiente
                conforme a la legislación aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                4. Productos con defectos o que no corresponden al pedido
              </h2>

              <p>
                Si recibes un producto que presenta un defecto de fabricación,
                llegó dañado, no corresponde con lo solicitado o presenta una
                característica distinta a la ofrecida, comunícate con MEJI a:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-4 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>

              <p className="mt-4">
                Incluye tu número de pedido y, cuando sea posible, fotografías
                del producto y del empaque.
              </p>

              <p className="mt-4">
                MEJI analizará el caso y determinará la solución que corresponda
                conforme a la legislación aplicable y a las condiciones de la
                compra.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. Garantías
              </h2>

              <p>
                MEJI respetará las garantías que correspondan a los productos
                comercializados.
              </p>

              <p className="mt-4">
                Cuando resulte aplicable una garantía legal, ésta se otorgará de
                conformidad con la legislación mexicana.
              </p>

              <p className="mt-4">
                Para hacer efectiva una garantía, comunícate con:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-2 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Cambios por talla o color
              </h2>

              <p>
                Si deseas solicitar un cambio de talla o color por una elección
                realizada durante la compra, comunícate con MEJI antes de
                enviar el producto.
              </p>

              <p className="mt-4">
                La posibilidad de realizar el cambio dependerá de la
                disponibilidad del producto, estado del artículo, condiciones
                particulares de la compra y los derechos que correspondan a la
                persona consumidora.
              </p>

              <p className="mt-4">
                Cuando el cambio sea solicitado por una razón distinta a un
                defecto o incumplimiento atribuible a MEJI, los costos de envío
                podrán corresponder a la persona cliente cuando legalmente
                resulte procedente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Productos personalizados
              </h2>

              <p>
                Cuando MEJI ofrezca productos elaborados específicamente de
                acuerdo con instrucciones o características particulares
                solicitadas por la persona cliente, las condiciones aplicables
                podrán ser diferentes a las de productos estándar.
              </p>

              <p className="mt-4">
                Antes de comenzar un trabajo personalizado, MEJI podrá
                confirmar las características solicitadas.
              </p>

              <p className="mt-4">
                Los derechos que la legislación mexicana reconozca a la persona
                consumidora permanecerán vigentes.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Productos dañados durante el envío
              </h2>

              <p>
                Si el producto presenta daños aparentemente ocasionados durante
                el transporte, recomendamos:
              </p>

              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>Fotografiar el paquete cuando sea posible.</li>
                <li>Fotografiar el producto.</li>
                <li>Conservar el empaque.</li>
                <li>Comunicarte con MEJI.</li>
                <li>Proporcionar el número de pedido.</li>
              </ol>

              <p className="mt-4">
                MEJI dará seguimiento al caso y determinará el procedimiento
                correspondiente con la empresa de paquetería.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Cancelación antes del envío
              </h2>

              <p>
                Si deseas cancelar un pedido antes de que sea enviado,
                comunícate inmediatamente con:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-3 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>

              <p className="mt-4">
                La solicitud será revisada de acuerdo con el estado del pedido
                y con los derechos que correspondan conforme a la legislación
                aplicable.
              </p>

              <p className="mt-4">
                Debido a que las piezas de MEJI pueden producirse bajo pedido,
                un pedido podría encontrarse ya en proceso de preparación o
                producción al momento de recibir una solicitud de cancelación.
              </p>

              <p className="mt-4">
                Esto no elimina los derechos legales de la persona consumidora.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Devolución del producto
              </h2>

              <p>
                Cuando una devolución resulte procedente, MEJI indicará a la
                persona cliente el procedimiento para realizarla.
              </p>

              <p className="mt-4">
                Los costos de transporte relacionados con una devolución
                dependerán de la causa de la devolución y de las disposiciones
                legales aplicables.
              </p>

              <p className="mt-4">
                En los casos en que la devolución corresponda a un defecto,
                incumplimiento o garantía, MEJI cubrirá los gastos que legalmente
                correspondan.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                11. Reembolsos
              </h2>

              <p>
                Cuando corresponda realizar un reembolso, MEJI procesará la
                devolución del importe conforme al método y procedimiento
                aplicables a la operación.
              </p>

              <p className="mt-4">
                El tiempo en que el dinero se refleje nuevamente en la cuenta de
                la persona cliente puede depender de la institución financiera o
                plataforma de pago utilizada.
              </p>

              <p className="mt-4">
                Cuando el pago haya sido realizado mediante una plataforma de
                terceros, el reembolso podrá procesarse mediante dicha
                plataforma.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                12. Pedidos con varios productos
              </h2>

              <p>
                Cuando una solicitud de cambio o devolución corresponda
                únicamente a uno o algunos productos de un pedido que contenga
                varias piezas, MEJI analizará únicamente los productos
                involucrados, salvo que por la naturaleza de la operación
                corresponda otra solución.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                13. Promociones y descuentos
              </h2>

              <p>
                Los productos adquiridos mediante promociones o descuentos
                conservan los derechos que correspondan a la persona
                consumidora conforme a la legislación aplicable.
              </p>

              <p className="mt-4">
                Las condiciones específicas de una promoción podrán establecerse
                al momento de la compra, siempre que sean claras y no impliquen
                una renuncia a derechos irrenunciables.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                14. Cómo solicitar atención
              </h2>

              <p>
                Envía un correo a:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-2 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>

              <p className="mt-5">
                Con el asunto:
              </p>

              <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 font-mono text-sm text-white/80">
                CAMBIO O DEVOLUCIÓN – PEDIDO [NÚMERO DE PEDIDO]
              </div>

              <p className="mt-5">
                Incluye:
              </p>

              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Nombre completo.</li>
                <li>Número de pedido.</li>
                <li>Producto involucrado.</li>
                <li>Motivo de la solicitud.</li>
                <li>Fotografías cuando sean necesarias.</li>
                <li>Información adicional relevante.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                15. Derechos de las personas consumidoras
              </h2>

              <p>
                Nada de lo establecido en esta política pretende limitar,
                eliminar o renunciar a los derechos reconocidos por la
                legislación mexicana.
              </p>

              <p className="mt-4">
                En caso de que exista una disposición legal que otorgue un
                derecho adicional a la persona consumidora, dicha disposición
                será aplicable.
              </p>
            </section>

            <section className="border-t border-white/10 pt-10">
              <h2 className="mb-4 text-xl font-semibold text-white">
                Contacto
              </h2>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="font-semibold text-white">MEJI</p>

                <p className="mt-2 text-white/70">
                  Juan Raul Martinez Sanchez
                </p>

                <p className="mt-1 text-white/70">
                  RFC: MASJ800504869
                </p>

                <p className="mt-4 text-white/70">
                  Retorno La Hacienda 4, Ex Hacienda Santa Teresa
                  <br />
                  San Andrés Cholula, Puebla, C.P. 72810
                  <br />
                  México
                </p>

                <p className="mt-4 text-white/70">
                  Teléfono: 813 708 2982
                </p>

                <p className="mt-1">
                  <a
                    href="mailto:hola@meji.mx"
                    className="text-pink-400 hover:text-pink-300"
                  >
                    hola@meji.mx
                  </a>
                </p>
              </div>

              <p className="mt-6 text-sm text-white/40">
                Última actualización: octubre de 2026.
              </p>
            </section>
          </div>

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