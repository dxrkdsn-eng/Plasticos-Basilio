// Para usar fotos reales: coloca la foto en public/products/ (o súbela desde /admin.html) (jpg/webp, cuadrada, mínimo 600×600)
// y cambia el import, o usa una URL en el campo image.
// PENDIENTE: validar con el cliente (nombres, descripciones y colores de ejemplo).
// "keywords" es opcional y no se muestra: sirve para que la búsqueda entienda sinónimos.
const cubeta = '/products/cubeta.svg'
const cubetaTapa = '/products/cubeta-tapa.svg'
const palangana = '/products/palangana.svg'
const palanganaHonda = '/products/palangana-honda.svg'
const tina = '/products/tina.svg'
const garrafon = '/products/garrafon.svg'
const bidon = '/products/bidon.svg'
const frasco = '/products/frasco.svg'
const especiero = '/products/especiero.svg'
const recipiente = '/products/recipiente.svg'
const recipienteSet = '/products/recipiente-set.svg'
const silla = '/products/silla.svg'
const sillaBrazos = '/products/silla-brazos.svg'
const taburete = '/products/taburete.svg'
const escoba = '/products/escoba.svg'
const trapeador = '/products/trapeador.svg'
const recogedor = '/products/recogedor.svg'
const canasta = '/products/canasta.svg'
const ganchos = '/products/ganchos.svg'
const organizador = '/products/organizador.svg'
const zafacon = '/products/zafacon.svg'

export const categories = [
  { id: 'cubetas', label: 'Cubetas' },
  { id: 'palanganas', label: 'Palanganas' },
  { id: 'envases', label: 'Envases' },
  { id: 'recipientes', label: 'Recipientes' },
  { id: 'sillas', label: 'Sillas' },
  { id: 'limpieza', label: 'Limpieza' },
  { id: 'hogar', label: 'Hogar' },
]

export const products = [
  { id: 'cubeta-10l', name: 'Cubeta de 10 L con asa', category: 'cubetas', description: 'Asa metálica con agarre. Rojo, azul y negro.', keywords: 'balde', image: cubeta },
  { id: 'cubeta-5gal-tapa', name: 'Cubeta de 5 galones con tapa', category: 'cubetas', description: 'Tapa de cierre ajustado, para guardar agua o granos.', keywords: 'balde, cubo', image: cubetaTapa },
  { id: 'cubeta-reforzada-12l', name: 'Cubeta reforzada de 12 L', category: 'cubetas', description: 'Pared gruesa para trabajo pesado en casa o taller.', keywords: 'balde', image: cubeta },
  { id: 'palangana-8l', name: 'Palangana redonda de 8 L', category: 'palanganas', description: '38 cm de diámetro. Ideal para lavar y remojar.', keywords: 'ponchera', image: palangana },
  { id: 'palangana-honda-15l', name: 'Palangana honda de 15 L', category: 'palanganas', description: 'Borde reforzado. Disponible en varios colores.', keywords: 'ponchera', image: palanganaHonda },
  { id: 'tina-ovalada-40l', name: 'Tina ovalada de 40 L', category: 'palanganas', description: 'Con asas laterales. Para lavar ropa o bañar a los niños.', keywords: 'bañera, ponchera', image: tina },
  { id: 'botellon-5gal', name: 'Botellón de 5 galones', category: 'envases', description: 'Para agua purificada. Tapa con sello.', keywords: 'garrafón, agua', image: garrafon },
  { id: 'bidon-10l', name: 'Bidón de 10 L con tapa rosca', category: 'envases', description: 'Asa integrada y boca ancha para llenar sin derrames.', keywords: 'galón, galonera', image: bidon },
  { id: 'frasco-1l', name: 'Frasco de 1 L con tapa rosca', category: 'envases', description: 'Plástico transparente para granos, dulces o picaderas.', keywords: 'pote', image: frasco },
  { id: 'especiero-set', name: 'Set de 3 especieros', category: 'envases', description: 'Frascos de 250 ml con tapa dosificadora.', keywords: '', image: especiero },
  { id: 'recipiente-hermetico-1l', name: 'Recipiente hermético de 1.2 L', category: 'recipientes', description: 'Tapa con broches y empaque. Apto para la nevera.', keywords: 'tupper, táper', image: recipiente },
  { id: 'recipientes-redondos-set', name: 'Set de 3 recipientes redondos', category: 'recipientes', description: 'Medidas de 0.5, 1 y 1.5 L. Se guardan uno dentro de otro.', keywords: 'tupper, táper', image: recipienteSet },
  { id: 'recipiente-rectangular-3l', name: 'Recipiente rectangular de 3.5 L', category: 'recipientes', description: 'Para guardar comida o llevar el almuerzo.', keywords: 'tupper, táper, lonchera', image: recipiente },
  { id: 'silla-sin-brazos', name: 'Silla plástica apilable sin brazos', category: 'sillas', description: 'Soporta hasta 120 kg. Ideal para actividades y negocios.', keywords: '', image: silla },
  { id: 'silla-con-brazos', name: 'Silla plástica con brazos', category: 'sillas', description: 'Respaldo alto y asiento amplio. Para la galería o el patio.', keywords: 'butaca', image: sillaBrazos },
  { id: 'banco-redondo', name: 'Banco redondo', category: 'sillas', description: '45 cm de alto. Ligero y apilable.', keywords: 'taburete, banqueta', image: taburete },
  { id: 'escoba-abierta', name: 'Escoba de cerdas abiertas', category: 'limpieza', description: 'Para el patio y la acera. Palo de 1.2 m.', keywords: '', image: escoba },
  { id: 'suape-algodon', name: 'Suape de algodón', category: 'limpieza', description: 'Cabeza de algodón absorbente con rosca universal.', keywords: 'trapeador, mapo', image: trapeador },
  { id: 'recogedor-mango', name: 'Recogedor con mango', category: 'limpieza', description: 'Borde de goma que no deja el polvo atrás.', keywords: 'pala', image: recogedor },
  { id: 'canasto-ropa-40l', name: 'Canasto para ropa de 40 L', category: 'hogar', description: 'Con ventilación y asas laterales.', keywords: 'canasta, cesto', image: canasta },
  { id: 'ganchos-12', name: 'Ganchos para ropa, paquete de 12', category: 'hogar', description: 'Con muesca para tirantes. Varios colores.', keywords: 'perchas', image: ganchos },
  { id: 'caja-organizadora-30l', name: 'Caja organizadora de 30 L', category: 'hogar', description: 'Tapa con seguros. Se apila en el clóset o la marquesina.', keywords: '', image: organizador },
  { id: 'zafacon-20l', name: 'Zafacón de 20 L con tapa de pedal', category: 'hogar', description: 'Tapa de pedal y cubo interior removible.', keywords: 'basurero, papelera, bote de basura', image: zafacon },
]

export const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? ''
