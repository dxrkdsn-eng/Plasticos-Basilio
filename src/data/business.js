export const business = {
  name: 'Plásticos Basilio',
  whatsapp: '18297633435', // internacional, sin "+" ni espacios
  phoneDisplay: '829-763-3435',
  phoneHref: 'tel:+18297633435',
  // PENDIENTE: dirección real
  address: 'Calle Ejemplo #123, Sector Ejemplo, Santo Domingo, República Dominicana',
  // PENDIENTE: horario real
  hours: [
    { days: 'Lunes a viernes', time: '8:00 a. m. a 6:00 p. m.' },
    { days: 'Sábado', time: '8:00 a. m. a 2:00 p. m.' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
  email: '', // opcional: vacío oculta la fila de correo
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`

export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, me gustaría información sobre sus productos.'

export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}

export function productWhatsappLink(productName) {
  return whatsappLink(`Hola, me interesa el producto "${productName}". ¿Me pueden dar precio y disponibilidad?`)
}
