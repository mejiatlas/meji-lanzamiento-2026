# MEJI — Revisión inicial 01

## Cambios realizados

- Se corrigió la ruta de la imagen principal de Sin Pedigree: el archivo real es `hero.jpeg`.
- Se identificó explícitamente a Patitas Peludas como el albergue de Hugo.
- Se incorporó el compromiso de que todas las ganancias de la campaña Sin Pedigree se destinan íntegramente a Patitas Peludas.
- Se añadió un enlace interno hacia la sección informativa del albergue.
- Se corrigieron referencias a imágenes de Macuahuitl, Artesanías y Complemento que no coincidían con los nombres/extensiones reales.
- Se retiró la referencia a una imagen de Parejas que no existe en el paquete entregado, para evitar una imagen rota.
- Se corrigió la imagen de respaldo de la página dinámica de producto para utilizar un recurso que sí existe.

## Hallazgos que bloquean una salida segura a producción

1. **El importe del pago se confía al navegador.** La API de creación de preferencias recibe `unit_price`, título y cantidad desde el cliente y los envía a Mercado Pago sin reconstruir los importes desde un catálogo confiable del servidor. Un usuario podría alterar esos valores antes de pagar.
2. **No existe una notificación/webhook de Mercado Pago en el proyecto revisado.** No se encontró una ruta que reciba y valide las notificaciones de pago.
3. **La confirmación depende del almacenamiento local del navegador.** La página de confirmación muestra el pedido a partir de `localStorage`; eso no demuestra que Mercado Pago haya aprobado el pago.
4. **Los pedidos no tienen persistencia de servidor.** El registro actual se guarda en el navegador. No hay una base de datos ni un panel/flujo administrativo para recuperar pedidos si el cliente cambia de dispositivo o borra sus datos.
5. **Selección del enlace de pago.** El cliente prefiere `sandbox_init_point` cuando Mercado Pago devuelve ambos enlaces. Debe definirse explícitamente el modo de pruebas/producción antes del lanzamiento.
6. **Catálogo incompleto.** La ficha dinámica `/tienda/[id]` utiliza un nombre, precio y opciones genéricos para distintas rutas de colección. Hace falta un catálogo real de productos, variantes, precios e identificadores estables.

## Validación

- Se hizo una revisión estática de las referencias literales `/images/...` en archivos TSX: no quedan rutas literales inexistentes.
- No fue posible ejecutar `npm ci` dentro del entorno de revisión: la instalación agotó el tiempo disponible en dos intentos. Por ello no se declara que `lint` o `build` hayan pasado.

## Seguridad del paquete

La copia de entrega excluye `.env.local`, `.git`, `node_modules` y `.next`. El ZIP original incluía `.env.local` con una variable `MERCADOPAGO_ACCESS_TOKEN`; el archivo no aparece versionado en el historial Git incluido. Como buena práctica, conviene rotar el token de Mercado Pago y mantenerlo únicamente en variables de entorno privadas del entorno de despliegue.
