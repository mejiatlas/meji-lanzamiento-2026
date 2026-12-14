"use client";

import Link from "next/link";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AvisoDePrivacidadPage() {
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
              Aviso de Privacidad
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Información sobre el tratamiento y protección de tus datos
              personales al utilizar meji.mx.
            </p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-white/75">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Responsable del tratamiento
              </h2>

              <p>
                <strong className="text-white">MEJI</strong>, marca comercial
                operada por <strong className="text-white">Juan Raul Martinez
                Sanchez</strong>, es responsable del tratamiento y protección
                de los datos personales proporcionados a través de meji.mx,
                sus formularios, procesos de compra y medios de contacto.
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="font-semibold text-white">
                  Juan Raul Martinez Sanchez
                </p>

                <p className="mt-2 text-white/70">
                  RFC: MASJ800504869
                </p>

                <p className="mt-3 text-white/70">
                  Retorno La Hacienda 4, Ex Hacienda Santa Teresa
                  <br />
                  San Andrés Cholula, Puebla, C.P. 72810
                  <br />
                  México
                </p>

                <p className="mt-3 text-white/70">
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
                2. Datos personales que podemos recabar
              </h2>

              <p>
                Para realizar compras, procesar pedidos, atender solicitudes y
                prestar los servicios relacionados con MEJI, podemos recabar:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Nombre y apellidos.</li>
                <li>Correo electrónico.</li>
                <li>Número telefónico.</li>
                <li>Domicilio de entrega.</li>
                <li>Calle y número.</li>
                <li>Colonia.</li>
                <li>Código postal.</li>
                <li>Ciudad y estado.</li>
                <li>Referencias de entrega.</li>
                <li>Datos necesarios para facturación.</li>
                <li>
                  Información relacionada con productos, pedidos y
                  transacciones.
                </li>
              </ul>

              <p className="mt-4">
                MEJI no solicita deliberadamente datos personales sensibles
                para realizar una compra.
              </p>

              <p className="mt-4">
                Los datos financieros necesarios para realizar el pago podrán
                ser tratados directamente por los proveedores de servicios de
                pago correspondientes.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. Finalidades del tratamiento
              </h2>

              <p>
                Los datos personales serán utilizados para las siguientes
                finalidades necesarias para la operación de MEJI:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Procesar y administrar pedidos.</li>
                <li>Confirmar compras.</li>
                <li>Comunicarnos respecto de los pedidos.</li>
                <li>Preparar y entregar productos.</li>
                <li>Coordinar servicios de mensajería y envío.</li>
                <li>Atender dudas, aclaraciones y reclamaciones.</li>
                <li>Dar seguimiento a cambios y devoluciones.</li>
                <li>Emitir comprobantes fiscales cuando corresponda.</li>
                <li>Cumplir obligaciones legales aplicables.</li>
                <li>Mantener registros internos de operaciones.</li>
                <li>Prevenir operaciones fraudulentas.</li>
                <li>Proporcionar soporte relacionado con la compra.</li>
              </ul>

              <p className="mt-4">
                Cuando resulte aplicable, los datos podrán utilizarse para
                enviar información comercial, novedades, lanzamientos o
                promociones de MEJI.
              </p>

              <p className="mt-4">
                La persona titular podrá solicitar dejar de recibir
                comunicaciones comerciales escribiendo a{" "}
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
                4. Transferencia de datos
              </h2>

              <p>
                Para cumplir con las finalidades descritas, MEJI podrá compartir
                los datos estrictamente necesarios con terceros que participen
                en la operación de la compra, incluyendo:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Empresas de paquetería y mensajería.</li>
                <li>Proveedores de servicios tecnológicos.</li>
                <li>Proveedores de servicios de pago.</li>
                <li>Proveedores relacionados con el sitio web.</li>
                <li>Autoridades competentes cuando exista obligación legal.</li>
              </ul>

              <p className="mt-4">
                MEJI procurará compartir únicamente los datos necesarios para
                cumplir con la finalidad correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. Medios de pago
              </h2>

              <p>
                Los pagos realizados mediante plataformas de terceros serán
                procesados conforme a los mecanismos de seguridad y condiciones
                establecidos por el proveedor correspondiente.
              </p>

              <p className="mt-4">
                MEJI no solicita por correo electrónico, llamadas o mensajes
                contraseñas, códigos de seguridad o información bancaria
                confidencial que no sea necesaria para la operación del pedido.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Derechos ARCO
              </h2>

              <p>
                La persona titular podrá ejercer sus derechos de:
              </p>

              <ul className="mt-4 space-y-4">
                <li>
                  <strong className="text-white">Acceso:</strong> conocer qué
                  datos personales tenemos y cómo los utilizamos.
                </li>

                <li>
                  <strong className="text-white">Rectificación:</strong>{" "}
                  solicitar la corrección de datos incorrectos, incompletos o
                  desactualizados.
                </li>

                <li>
                  <strong className="text-white">Cancelación:</strong>{" "}
                  solicitar la eliminación de sus datos cuando legalmente
                  resulte procedente.
                </li>

                <li>
                  <strong className="text-white">Oposición:</strong> oponerse
                  al tratamiento de sus datos para determinadas finalidades
                  cuando legalmente resulte procedente.
                </li>
              </ul>

              <p className="mt-5">
                Para ejercer estos derechos, la persona titular podrá enviar
                una solicitud a:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-2 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>

              <p className="mt-4">
                La solicitud deberá contener información que permita
                identificar a la persona titular y localizar los datos respecto
                de los cuales se solicita el ejercicio del derecho, así como
                una descripción clara de la solicitud.
              </p>

              <p className="mt-4">
                MEJI podrá solicitar información adicional para verificar la
                identidad de la persona solicitante cuando resulte necesario.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Limitación del uso o divulgación
              </h2>

              <p>
                La persona titular podrá solicitar la limitación del uso o
                divulgación de sus datos personales, particularmente respecto
                de comunicaciones comerciales, mediante solicitud enviada a:
              </p>

              <a
                href="mailto:hola@meji.mx"
                className="mt-3 inline-block text-pink-400 hover:text-pink-300"
              >
                hola@meji.mx
              </a>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Cookies y tecnologías similares
              </h2>

              <p>
                El sitio meji.mx podrá utilizar cookies, almacenamiento local y
                tecnologías similares necesarias para el funcionamiento del
                sitio, la gestión del carrito de compras, la navegación, la
                seguridad y determinadas funciones de la tienda.
              </p>

              <p className="mt-4">
                Estas tecnologías podrán permitir que el sitio recuerde
                información necesaria para mantener el funcionamiento de la
                experiencia de compra.
              </p>

              <p className="mt-4">
                La persona usuaria puede configurar determinadas opciones de
                cookies desde su navegador. La desactivación de algunas
                tecnologías podría afectar determinadas funciones del sitio.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Conservación de los datos
              </h2>

              <p>
                Los datos personales serán conservados durante el tiempo que
                resulte necesario para cumplir con las finalidades descritas en
                este aviso, atender obligaciones legales, fiscales,
                administrativas o contractuales, o resolver posibles
                controversias.
              </p>

              <p className="mt-4">
                Una vez que los datos ya no sean necesarios, serán eliminados o
                tratados conforme a las disposiciones aplicables.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Seguridad
              </h2>

              <p>
                MEJI implementará medidas administrativas, técnicas y físicas
                razonables para proteger los datos personales contra daño,
                pérdida, alteración, destrucción, acceso o tratamiento no
                autorizado.
              </p>

              <p className="mt-4">
                Los datos relacionados con pagos podrán ser tratados
                directamente por las plataformas de pago utilizadas en la
                tienda.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                11. Cambios al Aviso de Privacidad
              </h2>

              <p>
                MEJI podrá modificar o actualizar este Aviso de Privacidad
                cuando resulte necesario debido a cambios legales, operativos,
                tecnológicos o en los servicios ofrecidos.
              </p>

              <p className="mt-4">
                Las modificaciones serán publicadas en meji.mx, dentro de la
                sección correspondiente al Aviso de Privacidad.
              </p>

              <p className="mt-4">
                Se recomienda revisar periódicamente esta sección para conocer
                cualquier actualización.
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