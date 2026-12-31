// src/mapData.ts
export type BiomeDot = {
  id: string;
  label: string;
  lat: number;
  lon: number;
  habitat: "Land" | "Ocean" | "Air" | "Wetlands";
  species: string[];
  note: string;
};

export const biomeDots: BiomeDot[] = [
  { id: "himalayas", label: "Himalayas", lat: 28.5, lon: 84.0, habitat: "Land", species: ["Snow leopard", "Red panda", "Himalayan black bear"], note: "High-altitude cliffs and bamboo forests." },
  { id: "amazon", label: "Amazon Basin", lat: -3.4, lon: -62.2, habitat: "Wetlands", species: ["Giant otter", "Scarlet macaw", "Toco toucan", "Green iguana"], note: "Flooded forests and river systems." },
  { id: "okavango", label: "Okavango Delta", lat: -19.3, lon: 22.9, habitat: "Wetlands", species: ["African leopard", "African elephant", "Hippopotamus", "Nile crocodile"], note: "Seasonal inland delta in Botswana." },
  { id: "arctic", label: "Arctic Sea Ice", lat: 78.0, lon: -15.0, habitat: "Ocean", species: ["Polar bear", "Narwhal", "Beluga whale", "Arctic fox", "Snowy owl"], note: "Frozen ocean and tundra." },
  { id: "pacific", label: "Pacific Ocean", lat: 10.0, lon: -150.0, habitat: "Ocean", species: ["Humpback whale", "Blue whale", "Orca", "Giant Pacific octopus"], note: "Open pelagic migration routes." },
  { id: "indo", label: "Indo-Pacific Reefs", lat: -4.0, lon: 120.0, habitat: "Ocean", species: ["Reef manta ray", "Giant manta ray", "Whale shark", "Green sea turtle", "Giant clam"], note: "Coral triangle biodiversity hotspot." },
  { id: "sahara", label: "Sahara Desert", lat: 24.0, lon: 8.0, habitat: "Land", species: ["Fennec fox", "Dromedary camel", "Saiga antelope"], note: "Arid dunes and desert scrub." },
  { id: "borneo", label: "Borneo", lat: 1.0, lon: 114.0, habitat: "Land", species: ["Bornean orangutan", "Clouded leopard", "Asian water monitor"], note: "Old-growth tropical rainforest." },
  { id: "madagascar", label: "Madagascar", lat: -19.0, lon: 47.0, habitat: "Land", species: ["Aye-aye", "Common chameleon"], note: "Isolated island evolution." },
  { id: "antarctica", label: "Antarctica", lat: -75.0, lon: 0.0, habitat: "Ocean", species: ["Emperor penguin", "Adélie penguin"], note: "Polar ice shelf and pack ice." },
  { id: "greatlakes", label: "North American Wetlands", lat: 45.0, lon: -85.0, habitat: "Wetlands", species: ["North American beaver", "American alligator", "Moose", "Capybara"], note: "Lakes, marshes, and temperate forests." },
  { id: "australia", label: "Australia", lat: -25.0, lon: 134.0, habitat: "Land", species: ["Eastern grey kangaroo", "Koala", "Tasmanian devil", "Platypus"], note: "Eucalyptus forest and outback." },
];

export function projectToPercent(lat: number, lon: number) {
  // Equirectangular projection for a 2:1 world SVG
  const x = ((lon + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
}
