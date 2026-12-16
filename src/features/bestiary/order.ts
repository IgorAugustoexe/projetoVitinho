export const adoptionPrice = 120;

export const addOns = [
  { id: "traje", name: "Traje alternativo", description: "Mesma pose, outro figurino", price: 60 },
  { id: "pose", name: "Nova pose", description: "Uma ilustração adicional", price: 120 },
  { id: "expressoes", name: "Expressões faciais", description: "Prancha com 3 expressões", price: 50 },
  { id: "objeto", name: "Objeto detalhado", description: "Acessório ilustrado à parte", price: 40 },
] as const;

export type AddOnId = (typeof addOns)[number]["id"];
const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatPrice = (price: number) => priceFormatter.format(price);
