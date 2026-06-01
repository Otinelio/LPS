const WHATSAPP_NUMBER = "22891910707";
const waLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export {
  waLink as w
};
