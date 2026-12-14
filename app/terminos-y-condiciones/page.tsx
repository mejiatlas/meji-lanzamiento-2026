"use client";

import Link from "next/link";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TerminosYCondicionesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050505] px-6 pb-24 pt-32 text-white">
        <div className="mx-auto max-w-4xl">
          {/* ENCABEZADO */}
          <div className="mb-12">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-pink-400">
              MEJI
            </p>

            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Términos y Condiciones
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Condiciones aplicables al uso de meji.mx y a las compras
              realizadas a través de nuestra tienda en línea.
            </p>
          </div>

          {/* CONTENIDO */}
          <div className="space-y-10 text-[15px] leading-7 text-white/75">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Identidad del proveedor
              </h2>

              <p>
                <strong className="text-white">MEJI</strong> es una marca
                comercial operada por:
              </p>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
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

                <p className="mt-1 text-white/70">
                  Correo: hola@meji.mx
                </p>
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                2. Objeto del sitio
              </h2>

              <p>
                MEJI es una tienda en línea dedicada a la comercialización de
                prendas y artículos de diseño.
              </p>

              <p className="mt-4">
                A través de <strong className="text-white">meji.mx</strong>,
                las personas usuarias podrán consultar productos, colecciones,
                precios, características, disponibilidad y realizar compras en
                línea.
              </p>

              <p className="mt-4">
                MEJI procurará que la información, fotografías,
                características y precios publicados sean claros, actuales y
                suficientes para que la persona consumidora pueda tomar una
                decisión de compra informada.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. Productos
              </h2>

              <p>
                Los productos disponibles en la tienda serán mostrados con
                información sobre sus principales características, precio,
                tallas, colores y demás elementos relevantes.
              </p>

              <p className="mt-4">
                Las fotografías tienen como finalidad mostrar los productos de
                manera representativa. Pueden existir pequeñas variaciones de
                color, textura o apariencia derivadas de la pantalla utilizada,
                iluminación, materiales o procesos de producción.
              </p>

              <p className="mt-4">
                La disponibilidad de un producto puede cambiar sin previo
                aviso.
              </p>

              <p className="mt-4">
                En caso de que un producto no pueda ser entregado después de
                haberse realizado el pago, MEJI informará a la persona cliente
                y, cuando corresponda, ofrecerá las alternativas disponibles o
                el reembolso correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                4. Productos fabricados bajo pedido
              </h2>

              <p>
                Las piezas de MEJI se producen bajo pedido. Esto significa que
                después de recibir y confirmar una compra, el producto puede
                pasar por un proceso de preparación, impresión, fabricación,
                personalización o producción antes de ser enviado.
              </p>

              <p className="mt-4">
                El tiempo necesario para preparar un pedido puede variar
                dependiendo del producto, cantidad de piezas, disponibilidad de
                materiales y volumen de pedidos.
              </p>

              <p className="mt-4">
                La fabricación bajo pedido no elimina los derechos que
                correspondan a la persona consumidora conforme a la legislación
                aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. Precios
              </h2>

              <p>
                Todos los precios publicados en la tienda se expresan en{" "}
                <strong className="text-white">pesos mexicanos (MXN)</strong>.
              </p>

              <p className="mt-4">
                El precio aplicable será el que se encuentre publicado en el
                momento de realizar la compra.
              </p>

              <p className="mt-4">
                Cuando corresponda, los precios incluirán los impuestos
                aplicables y los cargos adicionales serán mostrados antes de
                finalizar la compra.
              </p>

              <p className="mt-4">
                El costo de envío se mostrará durante el proceso de compra
                antes de realizar el pago.
              </p>

              <p className="mt-4">
                MEJI podrá modificar precios, promociones o disponibilidad,
                pero dichos cambios no afectarán una compra que ya haya sido
                confirmada conforme a las condiciones aplicables.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Envíos
              </h2>

              <p>
                El costo estándar de envío es de{" "}
                <strong className="text-white">$150 MXN</strong>.
              </p>

              <p className="mt-4">
                Las compras cuyo subtotal de productos sea igual o superior a{" "}
                <strong className="text-white">$750 MXN</strong> cuentan con
                envío gratuito, conforme a las condiciones vigentes de la
                tienda.
              </p>

              <p className="mt-4">
                Los tiempos de entrega dependerán de la preparación del pedido,
                la empresa de mensajería y el destino.
              </p>

              <p className="mt-4">
                Una vez entregado el paquete a la empresa de paquetería, el
                seguimiento podrá realizarse mediante la información
                proporcionada por MEJI o por la empresa de mensajería
                correspondiente.
              </p>

              <p className="mt-4">
                Para mayor información, consulta nuestra{" "}
                <Link
                  href="/politica-de-envios"
                  className="text-pink-400 underline underline-offset-4 hover:text-pink-300"
                >
                  Política de Envíos
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Área de entrega
              </h2>

              <p>
                MEJI podrá realizar envíos dentro de las zonas de cobertura
                disponibles de las empresas de mensajería utilizadas.
              </p>

              <p className="mt-4">
                En caso de que un domicilio se encuentre fuera de cobertura,
                presente restricciones especiales o requiera condiciones
                adicionales de entrega, MEJI podrá comunicarse con la persona
                cliente para buscar una alternativa.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Proceso de compra
              </h2>

              <p>
                Para realizar una compra, la persona cliente deberá:
              </p>

              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>Seleccionar el producto.</li>
                <li>Elegir las características disponibles.</li>
                <li>Agregar el producto al carrito.</li>
                <li>Revisar los productos seleccionados.</li>
                <li>Proporcionar los datos necesarios para la entrega.</li>
                <li>Revisar el resumen de compra.</li>
                <li>Revisar el costo total y envío.</li>
                <li>Seleccionar el método de pago disponible.</li>
                <li>Completar el proceso de pago.</li>
                <li>Recibir la confirmación correspondiente.</li>
              </ol>

              <p className="mt-4">
                Antes de finalizar la compra, la persona cliente podrá revisar
                y corregir la información proporcionada.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Confirmación del pedido
              </h2>

              <p>
                Una vez completado el proceso de compra, MEJI generará un
                número de pedido.
              </p>

              <p className="mt-4">
                La confirmación del pedido no necesariamente significa que el
                pago haya sido aprobado.
              </p>

              <p className="mt-4">
                Cuando el pago sea realizado mediante una plataforma externa,
                la confirmación definitiva del pago dependerá de la
                autorización correspondiente del proveedor de servicios de
                pago.
              </p>

              <p className="mt-4">
                MEJI podrá comunicarse con la persona cliente cuando sea
                necesario aclarar información relacionada con el pedido.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Métodos de pago
              </h2>

              <p>
                MEJI podrá ofrecer los métodos de pago disponibles y visibles
                durante el proceso de compra.
              </p>

              <p className="mt-4">
                Cuando se utilice{" "}
                <strong className="text-white">Mercado Pago</strong>, el
                procesamiento del pago se realizará mediante la plataforma
                correspondiente y estará sujeto a sus propios términos,
                condiciones y mecanismos de seguridad.
              </p>

              <p className="mt-4">
                MEJI no solicitará por correo electrónico, teléfono o mensajes
                las contraseñas, códigos de seguridad o información
                confidencial que no sea necesaria para la operación del pedido.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                11. Seguridad de las transacciones
              </h2>

              <p>
                MEJI implementará medidas razonables de seguridad para proteger
                la información proporcionada durante el proceso de compra.
              </p>

              <p className="mt-4">
                Los datos financieros utilizados durante el pago podrán ser
                tratados directamente por el proveedor de servicios de pago
                correspondiente.
              </p>

              <p className="mt-4">
                MEJI no almacena deliberadamente los datos completos de
                tarjetas bancarias de sus clientes para procesar pagos por
                cuenta propia.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                12. Cancelación de pedidos
              </h2>

              <p>
                La persona cliente podrá solicitar la cancelación de un pedido
                comunicándose con MEJI a través de:
              </p>

              <p className="mt-4">
                <a
                  href="mailto:hola@meji.mx"
                  className="text-pink-400 hover:text-pink-300"
                >
                  hola@meji.mx
                </a>
              </p>

              <p className="mt-4">
                La posibilidad de cancelar dependerá del estado en que se
                encuentre el pedido y de los derechos que correspondan a la
                persona consumidora conforme a la legislación aplicable.
              </p>

              <p className="mt-4">
                Si el pedido ya se encuentra en producción, preparación o
                envío, la solicitud será analizada conforme a las circunstancias
                del caso.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                13. Cambios y devoluciones
              </h2>

              <p>
                Los cambios y devoluciones se atenderán conforme a la{" "}
                <Link
                  href="/cambios-y-devoluciones"
                  className="text-pink-400 underline underline-offset-4 hover:text-pink-300"
                >
                  Política de Cambios y Devoluciones
                </Link>{" "}
                de MEJI.
              </p>

              <p className="mt-4">
                La política establece los supuestos, requisitos y procedimiento
                aplicables.
              </p>

              <p className="mt-4">
                Nada de lo establecido en esta sección pretende limitar los
                derechos que correspondan a la persona consumidora conforme a
                la legislación mexicana.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                14. Productos con defectos o fallas
              </h2>

              <p>
                Si una persona cliente recibe un producto que presenta un
                defecto de fabricación, daño atribuible al proceso de
                preparación o una característica distinta a la solicitada,
                deberá comunicarse con MEJI.
              </p>

              <p className="mt-4">
                Para facilitar la atención, podrá solicitarse:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Número de pedido.</li>
                <li>Descripción del problema.</li>
                <li>Fotografías del producto.</li>
                <li>Fotografías del empaque cuando sea relevante.</li>
                <li>Información adicional necesaria para analizar el caso.</li>
              </ul>

              <p className="mt-4">
                MEJI evaluará cada caso y, cuando corresponda, realizará la
                reposición, reparación, cambio o reembolso conforme a la
                legislación aplicable y a las condiciones de la compra.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                15. Garantías
              </h2>

              <p>
                Cuando un producto cuente con una garantía específica, sus
                condiciones serán informadas al momento de la compra o en la
                documentación correspondiente.
              </p>

              <p className="mt-4">
                Las garantías ofrecidas por MEJI no limitarán los derechos que
                correspondan a la persona consumidora conforme a la legislación
                aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                16. Facturación
              </h2>

              <p>
                Las personas clientes que requieran factura deberán solicitarla
                mediante los medios de contacto establecidos por MEJI y
                proporcionar la información fiscal necesaria para su emisión.
              </p>

              <p className="mt-4">
                La información fiscal proporcionada deberá ser correcta y
                corresponder a la persona física o moral que solicita el
                comprobante fiscal.
              </p>

              <p className="mt-4">
                MEJI podrá solicitar la información necesaria para emitir
                correctamente el comprobante fiscal correspondiente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                17. Promociones
              </h2>

              <p>
                Las promociones, descuentos, códigos y campañas estarán sujetas
                a las condiciones específicas publicadas para cada promoción.
              </p>

              <p className="mt-4">
                Cuando una promoción tenga vigencia, restricciones, productos
                participantes o condiciones especiales, éstas serán informadas
                antes de realizar la compra.
              </p>

              <p className="mt-4">
                Las promociones no podrán interpretarse de manera que eliminen
                derechos reconocidos por la legislación aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                18. Contenido del sitio
              </h2>

              <p>
                Los elementos gráficos, fotografías, ilustraciones, logotipos,
                nombres, diseños, textos y demás contenido de MEJI pertenecen a
                MEJI o se utilizan con la autorización correspondiente.
              </p>

              <p className="mt-4">
                No está permitido reproducir, modificar, distribuir o utilizar
                comercialmente dichos elementos sin autorización previa, salvo
                los usos permitidos por la legislación aplicable.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                19. Uso del sitio
              </h2>

              <p>
                La persona usuaria se compromete a utilizar{" "}
                <strong className="text-white">meji.mx</strong> de manera
                lícita y responsable.
              </p>

              <p className="mt-4">No deberá utilizar el sitio para:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Realizar actividades fraudulentas.</li>
                <li>Intentar acceder sin autorización a sistemas o información.</li>
                <li>Interferir con el funcionamiento del sitio.</li>
                <li>Introducir código malicioso.</li>
                <li>Utilizar información falsa para realizar operaciones.</li>
                <li>
                  Realizar actividades que puedan perjudicar a MEJI o a otras
                  personas usuarias.
                </li>
              </ul>

              <p className="mt-4">
                MEJI podrá adoptar las medidas necesarias frente a usos
                indebidos del sitio, sin afectar los derechos que correspondan a
                las personas consumidoras.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                20. Datos personales
              </h2>

              <p>
                El tratamiento de los datos personales proporcionados por las
                personas usuarias y clientes se realizará conforme al{" "}
                <Link
                  href="/aviso-de-privacidad"
                  className="text-pink-400 underline underline-offset-4 hover:text-pink-300"
                >
                  Aviso de Privacidad
                </Link>{" "}
                de MEJI.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                21. Atención, aclaraciones y reclamaciones
              </h2>

              <p>
                Para dudas, aclaraciones, reclamaciones o seguimiento de
                pedidos, la persona cliente podrá comunicarse mediante:
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p>
                  <strong className="text-white">Correo:</strong>{" "}
                  <a
                    href="mailto:hola@meji.mx"
                    className="text-pink-400 hover:text-pink-300"
                  >
                    hola@meji.mx
                  </a>
                </p>

                <p className="mt-2">
                  <strong className="text-white">Teléfono:</strong>{" "}
                  <a
                    href="tel:8137082982"
                    className="text-pink-400 hover:text-pink-300"
                  >
                    813 708 2982
                  </a>
                </p>
              </div>

              <p className="mt-4">
                MEJI procurará atender las solicitudes dentro de un plazo
                razonable y conforme a la naturaleza de cada caso.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                22. Modificaciones a los Términos y Condiciones
              </h2>

              <p>
                MEJI podrá actualizar estos Términos y Condiciones cuando
                existan cambios en la operación de la tienda, productos,
                métodos de pago, procesos de envío, requisitos legales o
                cualquier otra circunstancia que lo haga necesario.
              </p>

              <p className="mt-4">
                La versión vigente será publicada en{" "}
                <strong className="text-white">meji.mx</strong>.
              </p>

              <p className="mt-4">
                Los cambios no afectarán los derechos adquiridos ni las compras
                previamente realizadas bajo las condiciones aplicables al
                momento de la operación.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                23. Legislación aplicable
              </h2>

              <p>
                La relación entre MEJI y las personas consumidoras se regirá por
                la legislación mexicana aplicable.
              </p>

              <p className="mt-4">
                En particular, se observarán las disposiciones aplicables de
                protección al consumidor y comercio electrónico.
              </p>

              <p className="mt-4">
                Cualquier controversia será atendida inicialmente mediante
                comunicación directa con MEJI, sin perjuicio de los mecanismos
                de protección y reclamación disponibles ante las autoridades
                competentes.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                24. Aceptación
              </h2>

              <p>
                Al realizar una compra en{" "}
                <strong className="text-white">meji.mx</strong>, la persona
                cliente reconoce que tuvo acceso a la información relacionada
                con el producto, precio, envío, método de pago y condiciones
                aplicables a la operación.
              </p>

              <p className="mt-4">
                La aceptación de estos Términos y Condiciones no implica
                renuncia a los derechos que la legislación aplicable reconoce a
                las personas consumidoras.
              </p>
            </section>

            {/* DATOS FINALES */}
            <section className="border-t border-white/10 pt-10">
              <h2 className="mb-4 text-xl font-semibold text-white">
                Datos de contacto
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

          {/* BOTÓN */}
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