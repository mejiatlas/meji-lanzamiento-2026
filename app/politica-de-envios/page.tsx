"use client";

import Link from "next/link";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PoliticaDeEnviosPage() {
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
              Política de Envíos
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Todo lo que necesitas saber sobre la preparación, envío y entrega
              de tu pedido MEJI.
            </p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-white/75">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Productos bajo pedido
              </h2>

              <p>
                En MEJI, nuestras piezas se producen bajo pedido. Esto significa
                que después de recibir y confirmar una compra, el producto puede
                pasar por un proceso de preparación, impresión, fabricación,
                personalización o producción antes de ser enviado.
              </p>

              <p className="mt-4">
                El tiempo necesario para preparar un pedido puede variar
                dependiendo del producto, cantidad de piezas, disponibilidad de
                materiales y volumen de pedidos.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                2. Costo de envío
              </h2>

              <p>
                El costo estándar de envío dentro de las zonas de cobertura
                disponibles es de:
              </p>

              <div className="my-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-lg font-semibold text-white">
                  $150 MXN
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Envío estándar.
                </p>
              </div>

              <p>
                Las compras con un subtotal de productos igual o superior a
                <strong className="text-white"> $750 MXN </strong>
                cuentan con envío gratuito.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. ¿Cuándo comienza el proceso de envío?
              </h2>

              <p>
                El proceso de envío comienza una vez que el pedido ha sido
                confirmado y el pago correspondiente ha sido aprobado.
              </p>

              <p className="mt-4">
                Debido a que nuestras piezas se producen bajo pedido, primero
                debe completarse el proceso de preparación o producción y
                posteriormente el pedido será entregado a la empresa de
                paquetería correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                4. Tiempo de producción
              </h2>

              <p>
                El tiempo de producción puede variar dependiendo del producto y
                de la cantidad de piezas solicitadas.
              </p>

              <p className="mt-4">
                Cuando un producto o colección tenga un tiempo de preparación
                específico, éste podrá indicarse en la información
                correspondiente al producto o comunicarse directamente a la
                persona cliente.
              </p>

              <p className="mt-4">
                MEJI no establece en esta política un número fijo de días de
                producción, ya que los tiempos pueden cambiar de acuerdo con la
                naturaleza del pedido.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. Entrega a la paquetería
              </h2>

              <p>
                Una vez terminada la preparación del pedido, MEJI lo entregará a
                la empresa de paquetería disponible para el destino
                correspondiente.
              </p>

              <p className="mt-4">
                Cuando exista información de seguimiento, se proporcionará a la
                persona cliente el número de guía correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Tiempo de entrega
              </h2>

              <p>
                El tiempo de entrega dependerá principalmente de la empresa de
                paquetería, el destino y las condiciones operativas existentes
                al momento del envío.
              </p>

              <p className="mt-4">
                El tiempo de producción y el tiempo de traslado de la paquetería
                son periodos diferentes y deberán considerarse por separado.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Cobertura
              </h2>

              <p>
                MEJI realizará envíos a los destinos que se encuentren dentro de
                las zonas de cobertura de las empresas de paquetería utilizadas
                por la tienda.
              </p>

              <p className="mt-4">
                Algunas localidades, códigos postales o zonas consideradas de
                cobertura especial pueden estar sujetas a condiciones
                particulares de entrega.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Datos de envío
              </h2>

              <p>
                La persona cliente es responsable de proporcionar correctamente
                los datos necesarios para realizar la entrega:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Nombre completo.</li>
                <li>Calle y número.</li>
                <li>Colonia.</li>
                <li>Código postal.</li>
                <li>Ciudad o localidad.</li>
                <li>Estado.</li>
                <li>Referencias de entrega.</li>
                <li>Número telefónico de contacto.</li>
              </ul>

              <p className="mt-4">
                MEJI no será responsable por retrasos o imposibilidad de
                entrega derivados de información incorrecta, incompleta o
                insuficiente proporcionada por la persona cliente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Seguimiento del pedido
              </h2>

              <p>
                Cuando el pedido haya sido entregado a la empresa de paquetería
                y exista un número de guía, éste podrá ser proporcionado a la
                persona cliente mediante los medios de contacto registrados en
                su pedido.
              </p>

              <p className="mt-4">
                El seguimiento del traslado podrá realizarse directamente con
                la empresa de paquetería utilizando la información
                correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Retrasos de paquetería
              </h2>

              <p>
                Una vez que el pedido ha sido entregado a la empresa de
                paquetería, pueden presentarse situaciones que afecten el
                tiempo estimado de entrega, como condiciones climáticas,
                saturación operativa, incidencias logísticas, días inhábiles,
                restricciones de acceso u otras circunstancias fuera del
                control directo de MEJI.
              </p>

              <p className="mt-4">
                En caso de una incidencia, MEJI podrá apoyar a la persona
                cliente mediante el seguimiento correspondiente con la empresa
                de paquetería.
              </p>

              <p className="mt-4">
                Lo anterior no limita los derechos que correspondan a la persona
                consumidora conforme a la legislación aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                11. Paquetes no entregados
              </h2>

              <p>
                Si un paquete no puede ser entregado, la empresa de paquetería
                podrá realizar intentos adicionales de entrega o establecer un
                procedimiento para su recolección, devolución o reenvío,
                dependiendo de sus propias condiciones operativas.
              </p>

              <p className="mt-4">
                MEJI dará seguimiento a la incidencia y, cuando sea necesario,
                se comunicará con la persona cliente para determinar los pasos
                correspondientes.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                12. Paquetes con daño visible
              </h2>

              <p>
                Si al recibir un paquete la persona cliente observa daños
                visibles en el empaque, se recomienda documentar la condición
                del paquete mediante fotografías antes de abrirlo cuando sea
                posible y comunicarse con MEJI.
              </p>

              <p className="mt-4">
                En caso de que el producto presente daños atribuibles al
                transporte o algún problema relacionado con la entrega, MEJI
                analizará el caso y dará seguimiento conforme a la legislación
                aplicable y a su Política de Cambios y Devoluciones.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                13. Pedidos con varios productos
              </h2>

              <p>
                Cuando un pedido contenga diferentes productos, MEJI podrá
                prepararlos y enviarlos de acuerdo con la disponibilidad y
                tiempos de producción correspondientes.
              </p>

              <p className="mt-4">
                Si fuera necesario realizar envíos separados, MEJI informará a
                la persona cliente cuando dicha situación resulte relevante para
                su pedido.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                14. Envío gratuito
              </h2>

              <div className="my-5 rounded-2xl border border-pink-400/20 bg-pink-400/5 p-6">
                <p className="text-lg font-semibold text-white">
                  $750 MXN o más
                </p>

                <p className="mt-1 text-sm text-white/60">
                  Monto mínimo para envío gratuito.
                </p>
              </div>

              <p>
                El monto mínimo se calcula sobre el subtotal de los productos,
                antes del costo de envío.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                15. Contacto
              </h2>

              <p>
                Para dudas relacionadas con envíos, seguimiento, entrega o
                incidencias de un pedido:
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="font-semibold text-white">MEJI</p>

                <p className="mt-2 text-white/70">
                  Juan Raul Martinez Sanchez
                </p>

                <p className="mt-1 text-white/70">
                  Retorno La Hacienda 4, Ex Hacienda Santa Teresa
                  <br />
                  San Andrés Cholula, Puebla, C.P. 72810
                  <br />
                  México
                </p>

                <p className="mt-4 text-white/70">
                  Teléfono:{" "}
                  <a
                    href="tel:8137082982"
                    className="text-pink-400 hover:text-pink-300"
                  >
                    813 708 2982
                  </a>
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

            <section className="border-t border-white/10 pt-8">
              <p className="text-sm text-white/40">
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