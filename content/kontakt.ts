export const WHATSAPP = "https://wa.me/41793222626";
export const TEL = "tel:+41793222626";
export const TEL_BUERO = "tel:+41792919148";
export const MAIL = "mailto:tshd@bluewin.ch";

const karte = (ort: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ort)}`;
export const KARTE_TCL = karte("TC Leimental Birsmattstrasse 60 4106 Therwil");
export const KARTE_VITIS = karte("VITIS Hegenheimermattweg 121 4123 Allschwil");
export const KARTE_HALLE = karte("99er-Sporthalle Therwil");
