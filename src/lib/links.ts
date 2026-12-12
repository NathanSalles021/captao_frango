import { getStore } from './data';

const store = getStore();
const fullAddress = `${store.address.street} - ${store.address.neighborhood}, ${store.address.city} - ${store.address.state}`;

export const links = {
  order: store.orderUrl,
  whatsapp: `https://wa.me/${store.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site do Capitão Frango Terê.')}`,
  instagram: `https://www.instagram.com/${store.instagram}/`,
  phone: `tel:${store.phone}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
  fullAddress,
};

export const formatPhone = (e164: string) => {
  const d = e164.replace(/\D/g, '').slice(2); // remove 55
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
