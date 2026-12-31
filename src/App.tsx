import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { getAnimalImage } from "./images";
import { biomeDots, projectToPercent } from "./mapData";

const leopard = "https://images.unsplash.com/photo-1544979590-37e9b47eb705?auto=format&fit=crop&w=2200&q=90";
const jellyfish = "https://images.unsplash.com/photo-1495012379376-194a416fcc5f?auto=format&fit=crop&w=1400&q=90";

const species = [
  { name: "Snow leopard", scientific: "Panthera uncia", habitat: "Land", region: "Himalayas", status: "Vulnerable", image: getAnimalImage("Snow leopard") },
  { name: "Humpback whale", scientific: "Megaptera novaeangliae", habitat: "Ocean", region: "Pacific Ocean", status: "Recovering", image: getAnimalImage("Humpback whale") },
  { name: "Eurasian eagle-owl", scientific: "Bubo bubo", habitat: "Air", region: "Northern Eurasia", status: "Stable", image: getAnimalImage("Eurasian eagle-owl") },
  { name: "Bengal tiger", scientific: "Panthera tigris", habitat: "Land", region: "Indian subcontinent", status: "Endangered", image: getAnimalImage("Bengal tiger") },
  { name: "Moon jelly", scientific: "Aurelia aurita", habitat: "Ocean", region: "Open waters", status: "Abundant", image: jellyfish },
  { name: "African leopard", scientific: "Panthera pardus", habitat: "Land", region: "Sub-Saharan Africa", status: "Vulnerable", image: leopard },
  { name: "Red fox", scientific: "Vulpes vulpes", habitat: "Land", region: "Northern hemisphere", status: "Stable", image: getAnimalImage("Red fox") },
  { name: "Green sea turtle", scientific: "Chelonia mydas", habitat: "Ocean", region: "Tropical seas", status: "Endangered", image: getAnimalImage("Green sea turtle") },
  { name: "Reef manta ray", scientific: "Mobula alfredi", habitat: "Ocean", region: "Indo-Pacific", status: "Vulnerable", image: getAnimalImage("Reef manta ray") },
  { name: "Greater flamingo", scientific: "Phoenicopterus roseus", habitat: "Air", region: "Coastal wetlands", status: "Stable", image: getAnimalImage("Greater flamingo") },
  { name: "Poison dart frog", scientific: "Dendrobatidae", habitat: "Wetlands", region: "Central America", status: "Threatened", image: getAnimalImage("Poison dart frog") },
  { name: "Swallowtail butterfly", scientific: "Papilionidae", habitat: "Air", region: "Temperate forest", status: "Monitored", image: getAnimalImage("Swallowtail butterfly") },
  { name: "Masai giraffe", scientific: "Giraffa tippelskirchi", habitat: "Land", region: "East African savanna", status: "Endangered", image: getAnimalImage("Masai giraffe") },
  { name: "African elephant", scientific: "Loxodonta africana", habitat: "Land", region: "Sub-Saharan Africa", status: "Endangered", image: getAnimalImage("African elephant") },
  { name: "Plains zebra", scientific: "Equus quagga", habitat: "Land", region: "Eastern Africa", status: "Near threatened", image: getAnimalImage("Plains zebra") },
  { name: "Cheetah", scientific: "Acinonyx jubatus", habitat: "Land", region: "African grasslands", status: "Vulnerable", image: getAnimalImage("Cheetah") },
  { name: "Giant Pacific octopus", scientific: "Enteroctopus dofleini", habitat: "Ocean", region: "North Pacific", status: "Data deficient", image: getAnimalImage("Giant Pacific octopus") },
  { name: "Bottlenose dolphin", scientific: "Tursiops truncatus", habitat: "Ocean", region: "Temperate seas", status: "Stable", image: getAnimalImage("Bottlenose dolphin") },
  { name: "Grey reef shark", scientific: "Carcharhinus amblyrhynchos", habitat: "Ocean", region: "Coral reefs", status: "Endangered", image: getAnimalImage("Grey reef shark") },
  { name: "Long-snouted seahorse", scientific: "Hippocampus guttulatus", habitat: "Ocean", region: "Atlantic seagrass", status: "Data deficient", image: getAnimalImage("Long-snouted seahorse") },
  { name: "European brown bear", scientific: "Ursus arctos arctos", habitat: "Land", region: "Northern forests", status: "Protected", image: getAnimalImage("European brown bear") },
  { name: "Eurasian lynx", scientific: "Lynx lynx", habitat: "Land", region: "Boreal forest", status: "Recovering", image: getAnimalImage("Eurasian lynx") },
  { name: "White-tailed deer", scientific: "Odocoileus virginianus", habitat: "Land", region: "North America", status: "Stable", image: getAnimalImage("White-tailed deer") },
  { name: "Eastern grey squirrel", scientific: "Sciurus carolinensis", habitat: "Land", region: "Eastern woodlands", status: "Stable", image: getAnimalImage("Eastern grey squirrel") },
  { name: "Northern raccoon", scientific: "Procyon lotor", habitat: "Wetlands", region: "North America", status: "Expanding", image: getAnimalImage("Northern raccoon") },
  { name: "Scarlet macaw", scientific: "Ara macao", habitat: "Air", region: "Amazon rainforest", status: "Declining", image: getAnimalImage("Scarlet macaw") },
  { name: "Toco toucan", scientific: "Ramphastos toco", habitat: "Air", region: "South America", status: "Stable", image: getAnimalImage("Toco toucan") },
  { name: "Eclectus parrot", scientific: "Eclectus roratus", habitat: "Air", region: "Australasian rainforest", status: "Vulnerable", image: getAnimalImage("Eclectus parrot") },
  { name: "Indian peafowl", scientific: "Pavo cristatus", habitat: "Air", region: "Indian subcontinent", status: "Stable", image: getAnimalImage("Indian peafowl") },
  { name: "Black-and-red broadbill", scientific: "Cymbirhynchus macrorhynchos", habitat: "Air", region: "Southeast Asia", status: "Stable", image: getAnimalImage("Black-and-red broadbill") },
  { name: "Eastern grey kangaroo", scientific: "Macropus giganteus", habitat: "Land", region: "Eastern Australia", status: "Stable", image: getAnimalImage("Eastern grey kangaroo") },
  { name: "Koala", scientific: "Phascolarctos cinereus", habitat: "Land", region: "Eastern Australia", status: "Vulnerable", image: getAnimalImage("Koala") },
  { name: "Polar bear", scientific: "Ursus maritimus", habitat: "Land", region: "Arctic sea ice", status: "Vulnerable", image: getAnimalImage("Polar bear") },
  { name: "Snowy owl", scientific: "Bubo scandiacus", habitat: "Air", region: "Arctic tundra", status: "Vulnerable", image: getAnimalImage("Snowy owl") },
  { name: "Reindeer", scientific: "Rangifer tarandus", habitat: "Land", region: "Circumpolar tundra", status: "Vulnerable", image: getAnimalImage("Reindeer") },
  { name: "Adélie penguin", scientific: "Pygoscelis adeliae", habitat: "Ocean", region: "Antarctica", status: "Stable", image: getAnimalImage("Adélie penguin") },
  { name: "Common chameleon", scientific: "Chamaeleo chamaeleon", habitat: "Land", region: "Mediterranean scrub", status: "Stable", image: getAnimalImage("Common chameleon") },
  { name: "Green iguana", scientific: "Iguana iguana", habitat: "Land", region: "Central America", status: "Stable", image: getAnimalImage("Green iguana") },
  { name: "American alligator", scientific: "Alligator mississippiensis", habitat: "Wetlands", region: "Southeastern USA", status: "Recovered", image: getAnimalImage("American alligator") },
  { name: "Asian water monitor", scientific: "Varanus salvator", habitat: "Wetlands", region: "South and Southeast Asia", status: "Stable", image: getAnimalImage("Asian water monitor") },
  { name: "Capybara", scientific: "Hydrochoerus hydrochaeris", habitat: "Wetlands", region: "South America", status: "Stable", image: getAnimalImage("Capybara") },
  { name: "North American beaver", scientific: "Castor canadensis", habitat: "Wetlands", region: "North America", status: "Stable", image: getAnimalImage("North American beaver") },
  { name: "Dromedary camel", scientific: "Camelus dromedarius", habitat: "Land", region: "North Africa and Arabia", status: "Domesticated", image: getAnimalImage("Dromedary camel") },
  { name: "Fennec fox", scientific: "Vulpes zerda", habitat: "Land", region: "Sahara Desert", status: "Stable", image: getAnimalImage("Fennec fox") },
  { name: "California sea lion", scientific: "Zalophus californianus", habitat: "Ocean", region: "Eastern Pacific", status: "Stable", image: getAnimalImage("California sea lion") },
  { name: "Southern stingray", scientific: "Hypanus americanus", habitat: "Ocean", region: "Western Atlantic", status: "Near threatened", image: getAnimalImage("Southern stingray") },
  { name: "Bornean orangutan", scientific: "Pongo pygmaeus", habitat: "Land", region: "Borneo rainforest", status: "Critically endangered", image: getAnimalImage("Bornean orangutan") },
  { name: "Brown-throated sloth", scientific: "Bradypus variegatus", habitat: "Land", region: "Central and South America", status: "Stable", image: getAnimalImage("Brown-throated sloth") },
  { name: "Meerkat", scientific: "Suricata suricatta", habitat: "Land", region: "Southern Africa", status: "Stable", image: getAnimalImage("Meerkat") },
  { name: "Orca", scientific: "Orcinus orca", habitat: "Ocean", region: "Global oceans", status: "Data deficient", image: getAnimalImage("Orca") },
  { name: "Spotted hyena", scientific: "Crocuta crocuta", habitat: "Land", region: "Sub-Saharan Africa", status: "Stable", image: getAnimalImage("Spotted hyena") },
  { name: "Southern white rhinoceros", scientific: "Ceratotherium simum", habitat: "Land", region: "Southern Africa", status: "Near threatened", image: getAnimalImage("Southern white rhinoceros") },
  { name: "Bighorn sheep", scientific: "Ovis canadensis", habitat: "Land", region: "Western North America", status: "Stable", image: getAnimalImage("Bighorn sheep") },
  { name: "Mountain goat", scientific: "Oreamnos americanus", habitat: "Land", region: "North American ranges", status: "Stable", image: getAnimalImage("Mountain goat") },
  { name: "Alpine ibex", scientific: "Capra ibex", habitat: "Land", region: "European Alps", status: "Recovered", image: getAnimalImage("Alpine ibex") },
  { name: "Red panda", scientific: "Ailurus fulgens", habitat: "Land", region: "Eastern Himalayas", status: "Endangered", image: getAnimalImage("Red panda") },
  { name: "Western lowland gorilla", scientific: "Gorilla gorilla gorilla", habitat: "Land", region: "Central African rainforest", status: "Critically endangered", image: getAnimalImage("Western lowland gorilla") },
  { name: "Atlantic puffin", scientific: "Fratercula arctica", habitat: "Air", region: "North Atlantic", status: "Vulnerable", image: getAnimalImage("Atlantic puffin") },
  { name: "Moose", scientific: "Alces alces", habitat: "Wetlands", region: "Northern forests", status: "Stable", image: getAnimalImage("Moose") },
  { name: "Brown pelican", scientific: "Pelecanus occidentalis", habitat: "Air", region: "American coastlines", status: "Recovered", image: getAnimalImage("Brown pelican") },
  { name: "African lion", scientific: "Panthera leo", habitat: "Land", region: "Sub-Saharan Africa", status: "Vulnerable", image: getAnimalImage("African lion") },
  { name: "Hippopotamus", scientific: "Hippopotamus amphibius", habitat: "Wetlands", region: "Sub-Saharan Africa", status: "Vulnerable", image: getAnimalImage("Hippopotamus") },
  { name: "Black rhinoceros", scientific: "Diceros bicornis", habitat: "Land", region: "Eastern and southern Africa", status: "Critically endangered", image: getAnimalImage("Black rhinoceros") },
  { name: "Giant panda", scientific: "Ailuropoda melanoleuca", habitat: "Land", region: "Central China", status: "Vulnerable", image: getAnimalImage("Giant panda") },
  { name: "Harbor seal", scientific: "Phoca vitulina", habitat: "Ocean", region: "Northern coastlines", status: "Stable", image: getAnimalImage("Harbor seal") },
  { name: "Japanese macaque", scientific: "Macaca fuscata", habitat: "Land", region: "Japanese islands", status: "Stable", image: getAnimalImage("Japanese macaque") },
  { name: "Komodo dragon", scientific: "Varanus komodoensis", habitat: "Land", region: "Indonesian islands", status: "Endangered", image: getAnimalImage("Komodo dragon") },
  { name: "Okapi", scientific: "Okapia johnstoni", habitat: "Land", region: "Congo rainforest", status: "Endangered", image: getAnimalImage("Okapi") },
  { name: "Blue wildebeest", scientific: "Connochaetes taurinus", habitat: "Land", region: "African savanna", status: "Stable", image: getAnimalImage("Blue wildebeest") },
  { name: "Emperor penguin", scientific: "Aptenodytes forsteri", habitat: "Ocean", region: "Antarctica", status: "Near threatened", image: getAnimalImage("Emperor penguin") },
  { name: "Axolotl", scientific: "Ambystoma mexicanum", habitat: "Wetlands", region: "Mexico City canals", status: "Critically endangered", image: getAnimalImage("Axolotl") },
  { name: "Pangolin", scientific: "Manis pentadactyla", habitat: "Land", region: "South and Southeast Asia", status: "Critically endangered", image: getAnimalImage("Pangolin") },
  { name: "Platypus", scientific: "Ornithorhynchus anatinus", habitat: "Wetlands", region: "Eastern Australia", status: "Near threatened", image: getAnimalImage("Platypus") },
  { name: "Hammerhead shark", scientific: "Sphyrna mokarran", habitat: "Ocean", region: "Tropical coastlines", status: "Critically endangered", image: getAnimalImage("Hammerhead shark") },
  { name: "Arctic fox", scientific: "Vulpes lagopus", habitat: "Land", region: "Arctic tundra", status: "Least concern", image: getAnimalImage("Arctic fox") },
  { name: "Tasmanian devil", scientific: "Sarcophilus harrisii", habitat: "Land", region: "Tasmania", status: "Endangered", image: getAnimalImage("Tasmanian devil") },
  { name: "Manatee", scientific: "Trichechus manatus", habitat: "Ocean", region: "Caribbean and Gulf coast", status: "Vulnerable", image: getAnimalImage("Manatee") },
  { name: "Whale shark", scientific: "Rhincodon typus", habitat: "Ocean", region: "Tropical open oceans", status: "Vulnerable", image: getAnimalImage("Whale shark") },
  { name: "Blue whale", scientific: "Balaenoptera musculus", habitat: "Ocean", region: "Global oceans", status: "Endangered", image: getAnimalImage("Blue whale") },
  { name: "Great white shark", scientific: "Carcharodon carcharias", habitat: "Ocean", region: "Temperate coastal seas", status: "Vulnerable", image: getAnimalImage("Great white shark") },
  { name: "Narwhal", scientific: "Monodon monoceros", habitat: "Ocean", region: "Arctic waters", status: "Least concern", image: getAnimalImage("Narwhal") },
  { name: "Beluga whale", scientific: "Delphinapterus leucas", habitat: "Ocean", region: "Arctic and sub-Arctic seas", status: "Least concern", image: getAnimalImage("Beluga whale") },
  { name: "Giant manta ray", scientific: "Mobula birostris", habitat: "Ocean", region: "Tropical and subtropical oceans", status: "Endangered", image: getAnimalImage("Giant manta ray") },
  { name: "Lion's mane jellyfish", scientific: "Cyanea capillata", habitat: "Ocean", region: "Cold northern oceans", status: "Not evaluated", image: getAnimalImage("Lion's mane jellyfish") },
  { name: "Hawksbill sea turtle", scientific: "Eretmochelys imbricata", habitat: "Ocean", region: "Tropical coral reefs", status: "Critically endangered", image: getAnimalImage("Hawksbill sea turtle") },
  { name: "Leafy seadragon", scientific: "Phycodurus eques", habitat: "Ocean", region: "Southern Australian coast", status: "Least concern", image: getAnimalImage("Leafy seadragon") },
  { name: "Giant clam", scientific: "Tridacna gigas", habitat: "Ocean", region: "Indo-Pacific coral reefs", status: "Vulnerable", image: getAnimalImage("Giant clam") },
  { name: "Amur tiger", scientific: "Panthera tigris altaica", habitat: "Land", region: "Russian Far East", status: "Endangered", image: getAnimalImage("Amur tiger") },
  { name: "Clouded leopard", scientific: "Neofelis nebulosa", habitat: "Land", region: "Southeast Asian forests", status: "Vulnerable", image: getAnimalImage("Clouded leopard") },
  { name: "Maned wolf", scientific: "Chrysocyon brachyurus", habitat: "Land", region: "South American grasslands", status: "Near threatened", image: getAnimalImage("Maned wolf") },
  { name: "Giant anteater", scientific: "Myrmecophaga tridactyla", habitat: "Land", region: "Central and South America", status: "Vulnerable", image: getAnimalImage("Giant anteater") },
  { name: "Wolverine", scientific: "Gulo gulo", habitat: "Land", region: "Boreal forests and tundra", status: "Vulnerable", image: getAnimalImage("Wolverine") },
  { name: "Aye-aye", scientific: "Daubentonia madagascariensis", habitat: "Land", region: "Madagascar rainforests", status: "Endangered", image: getAnimalImage("Aye-aye") },
  { name: "Saiga antelope", scientific: "Saiga tatarica", habitat: "Land", region: "Eurasian steppe", status: "Near threatened", image: getAnimalImage("Saiga antelope") },
  { name: "Andean condor", scientific: "Vultur gryphus", habitat: "Air", region: "Andes mountains", status: "Vulnerable", image: getAnimalImage("Andean condor") },
  { name: "Kea", scientific: "Nestor notabilis", habitat: "Air", region: "New Zealand alpine ranges", status: "Endangered", image: getAnimalImage("Kea") },
  { name: "Bee hummingbird", scientific: "Mellisuga helenae", habitat: "Air", region: "Cuba", status: "Near threatened", image: getAnimalImage("Bee hummingbird") },
  { name: "Nile crocodile", scientific: "Crocodylus niloticus", habitat: "Wetlands", region: "Sub-Saharan wetlands", status: "Least concern", image: getAnimalImage("Nile crocodile") },
  { name: "Gharial", scientific: "Gavialis gangeticus", habitat: "Wetlands", region: "Indian river systems", status: "Critically endangered", image: getAnimalImage("Gharial") },
  { name: "Giant otter", scientific: "Pteronura brasiliensis", habitat: "Wetlands", region: "Amazon river basin", status: "Endangered", image: getAnimalImage("Giant otter") },
] as const;

type SpeciesDetail = { diet: string; lifespan: string; size: string; activity: string; fact: string; };

const speciesDetails: Record<string, SpeciesDetail> = {
  "Panthera uncia": { diet: "Wild sheep, ibex", lifespan: "15–18 years", size: "75–150 cm", activity: "Dawn and dusk", fact: "Its oversized paws act like natural snowshoes on steep Himalayan slopes." },
  "Megaptera novaeangliae": { diet: "Krill, small fish", lifespan: "80–90 years", size: "12–16 metres", activity: "Seasonal migration", fact: "Each population develops complex songs that evolve from year to year." },
  "Bubo bubo": { diet: "Mammals, birds", lifespan: "20–30 years", size: "58–75 cm", activity: "Nocturnal", fact: "Its powerful flight is nearly silent because of specialized feather edges." },
  "Panthera tigris": { diet: "Deer, wild boar", lifespan: "10–15 years", size: "2.4–3.1 metres", activity: "Mostly nocturnal", fact: "Every tiger has a stripe pattern as individual as a human fingerprint." },
  "Aurelia aurita": { diet: "Plankton", lifespan: "About 1 year", size: "5–40 cm", activity: "Continuous drifting", fact: "Four horseshoe-shaped organs visible through its bell are part of its digestive system." },
  "Panthera pardus": { diet: "Antelope, primates", lifespan: "12–17 years", size: "90–190 cm", activity: "Mostly nocturnal", fact: "A leopard can carry prey heavier than itself high into a tree." },
  "Vulpes vulpes": { diet: "Rodents, fruit, insects", lifespan: "3–6 years", size: "45–90 cm", activity: "Dawn and dusk", fact: "Red foxes use Earth's magnetic field to improve the accuracy of hunting leaps." },
  "Chelonia mydas": { diet: "Seagrass, algae", lifespan: "60–80 years", size: "80–120 cm", activity: "Daytime", fact: "Females navigate thousands of kilometres back to the beach where they hatched." },
  "Mobula alfredi": { diet: "Plankton", lifespan: "Around 40 years", size: "Up to 5.5 m wide", activity: "Day and night", fact: "Manta rays have the largest brain-to-body ratio of any living fish." },
  "Phoenicopterus roseus": { diet: "Algae, crustaceans", lifespan: "30–50 years", size: "110–150 cm", activity: "Daytime", fact: "Their pink color comes from carotenoid pigments in the food they filter." },
  "Dendrobatidae": { diet: "Ants, tiny insects", lifespan: "5–15 years", size: "1.5–6 cm", activity: "Daytime", fact: "Their warning colors advertise chemical defenses obtained partly from their diet." },
  "Papilionidae": { diet: "Flower nectar", lifespan: "Several weeks", size: "6–14 cm wingspan", activity: "Daytime", fact: "Some swallowtails mimic toxic butterflies to discourage predators." },
  "Giraffa tippelskirchi": { diet: "Leaves, shoots", lifespan: "20–25 years", size: "Up to 5.5 m tall", activity: "Daytime", fact: "A giraffe has seven neck vertebrae—the same number as a human." },
  "Loxodonta africana": { diet: "Grass, bark, fruit", lifespan: "60–70 years", size: "Up to 4 m tall", activity: "Day and night", fact: "Elephants communicate through low rumbles that can travel through the ground." },
  "Equus quagga": { diet: "Grasses", lifespan: "20–25 years", size: "1.2–1.4 m tall", activity: "Day and night", fact: "Striping may help confuse biting flies as they approach the zebra's coat." },
  "Acinonyx jubatus": { diet: "Small antelope", lifespan: "10–12 years", size: "110–140 cm", activity: "Daytime", fact: "A flexible spine allows the cheetah's stride to stretch to roughly seven metres." },
  "Enteroctopus dofleini": { diet: "Crabs, fish, shellfish", lifespan: "3–5 years", size: "Up to 5 m arm span", activity: "Mostly nocturnal", fact: "It has three hearts, blue blood, and thousands of chemical sensors in its suckers." },
  "Tursiops truncatus": { diet: "Fish, squid", lifespan: "40–60 years", size: "2–4 metres", activity: "Day and night", fact: "Dolphins use unique signature whistles that function much like individual names." },
  "Carcharhinus amblyrhynchos": { diet: "Reef fish, squid", lifespan: "About 25 years", size: "1.5–2 metres", activity: "Mostly nocturnal", fact: "Its exaggerated swimming posture is a warning display when it feels threatened." },
  "Hippocampus guttulatus": { diet: "Tiny crustaceans", lifespan: "3–5 years", size: "Up to 21 cm", activity: "Daytime", fact: "Male seahorses carry the developing young and give birth." },
  "Ursus arctos arctos": { diet: "Omnivorous", lifespan: "20–30 years", size: "1.5–2.8 metres", activity: "Variable", fact: "Brown bears can detect food from several kilometres away with an exceptional sense of smell." },
  "Lynx lynx": { diet: "Deer, hares", lifespan: "10–17 years", size: "80–130 cm", activity: "Dawn and dusk", fact: "Its broad, furry paws spread its weight across deep winter snow." },
  "Odocoileus virginianus": { diet: "Leaves, shoots, fruit", lifespan: "6–14 years", size: "1.5–2.2 metres", activity: "Dawn and dusk", fact: "The raised white tail flashes as a visual alarm to nearby deer." },
  "Sciurus carolinensis": { diet: "Seeds, nuts, fungi", lifespan: "6–12 years", size: "38–52 cm", activity: "Daytime", fact: "Forgotten seed caches help forests regenerate by planting future trees." },
  "Procyon lotor": { diet: "Omnivorous", lifespan: "2–5 years wild", size: "40–70 cm", activity: "Nocturnal", fact: "Highly sensitive front paws help raccoons identify objects, especially in water." },
  "Ara macao": { diet: "Fruit, nuts, seeds", lifespan: "40–50 years", size: "80–95 cm", activity: "Daytime", fact: "Pairs often remain bonded for life and reinforce that bond through mutual grooming." },
  "Ramphastos toco": { diet: "Fruit, insects, eggs", lifespan: "15–20 years", size: "55–65 cm", activity: "Daytime", fact: "Its enormous bill is lightweight and helps release excess body heat." },
  "Eclectus roratus": { diet: "Fruit, seeds, flowers", lifespan: "30–40 years", size: "35–40 cm", activity: "Daytime", fact: "Males are bright green while females are predominantly red and blue." },
  "Pavo cristatus": { diet: "Seeds, insects, plants", lifespan: "15–20 years", size: "Up to 2.3 m", activity: "Daytime", fact: "The eye-spotted train is made of elongated upper-tail feathers, not the true tail." },
  "Cymbirhynchus macrorhynchos": { diet: "Insects, fruit", lifespan: "Unknown", size: "20–24 cm", activity: "Daytime", fact: "It builds a hanging, pouch-like nest over water to reduce predator access." },
  "Macropus giganteus": { diet: "Grasses", lifespan: "8–12 years", size: "Up to 1.8 m", activity: "Dawn and dusk", fact: "Its elastic tendons recycle energy, making long-distance hopping remarkably efficient." },
  "Phascolarctos cinereus": { diet: "Eucalyptus leaves", lifespan: "10–15 years", size: "60–85 cm", activity: "Mostly nocturnal", fact: "Koalas may sleep up to 20 hours daily because their food provides little energy." },
  "Ursus maritimus": { diet: "Primarily seals", lifespan: "20–30 years", size: "1.8–2.8 metres", activity: "Day and night", fact: "Its skin is black and its apparently white fur is actually translucent." },
  "Bubo scandiacus": { diet: "Lemmings, birds", lifespan: "10–20 years", size: "52–71 cm", activity: "Day and night", fact: "Unlike many owls, snowy owls often hunt in daylight during the Arctic summer." },
  "Rangifer tarandus": { diet: "Lichens, grasses", lifespan: "15–20 years", size: "1.6–2.1 metres", activity: "Migratory", fact: "Both male and female reindeer grow antlers—unusual among deer." },
  "Pygoscelis adeliae": { diet: "Krill, fish", lifespan: "10–20 years", size: "46–71 cm", activity: "Daytime", fact: "Adélie penguins can dive to around 170 metres in pursuit of prey." },
  "Chamaeleo chamaeleon": { diet: "Insects", lifespan: "3–5 years", size: "20–40 cm", activity: "Daytime", fact: "Its eyes rotate independently, creating an almost complete field of view." },
  "Iguana iguana": { diet: "Leaves, flowers, fruit", lifespan: "10–20 years", size: "Up to 2 metres", activity: "Daytime", fact: "Green iguanas can survive falls from high forest canopies and are strong swimmers." },
  "Alligator mississippiensis": { diet: "Fish, birds, mammals", lifespan: "35–50 years", size: "2.5–4.5 metres", activity: "Dawn and dusk", fact: "Alligator-made ponds provide vital water refuges for many other wetland species." },
  "Varanus salvator": { diet: "Fish, carrion, rodents", lifespan: "10–15 years", size: "1.5–2.5 metres", activity: "Daytime", fact: "This powerful swimmer can remain underwater for many minutes while hunting." },
  "Hydrochoerus hydrochaeris": { diet: "Grasses, aquatic plants", lifespan: "8–12 years", size: "1–1.3 metres", activity: "Dawn and dusk", fact: "The world's largest rodent can remain submerged for roughly five minutes." },
  "Castor canadensis": { diet: "Bark, leaves, aquatic plants", lifespan: "10–20 years", size: "74–90 cm", activity: "Mostly nocturnal", fact: "Beaver dams create wetlands that support fish, birds, amphibians, and countless insects." },
  "Camelus dromedarius": { diet: "Desert vegetation", lifespan: "40–50 years", size: "1.8–2 metres tall", activity: "Daytime", fact: "Its hump stores fat—not water—while specialized blood cells help it withstand dehydration." },
  "Vulpes zerda": { diet: "Insects, rodents, fruit", lifespan: "10–14 years", size: "24–41 cm", activity: "Nocturnal", fact: "Enormous ears release heat and can detect prey moving beneath desert sand." },
  "Zalophus californianus": { diet: "Fish, squid", lifespan: "20–30 years", size: "1.5–2.4 metres", activity: "Day and night", fact: "Sea lions can rotate their hind flippers forward, allowing them to walk on land." },
  "Hypanus americanus": { diet: "Shellfish, worms, fish", lifespan: "15–25 years", size: "Up to 1.5 m wide", activity: "Day and night", fact: "Electroreceptors around the mouth detect prey hidden beneath seafloor sand." },
  "Pongo pygmaeus": { diet: "Fruit, leaves, insects", lifespan: "35–45 years", size: "1.2–1.5 metres", activity: "Daytime", fact: "Orangutans build a new sleeping nest high in the canopy nearly every evening." },
  "Bradypus variegatus": { diet: "Leaves and buds", lifespan: "20–30 years", size: "42–80 cm", activity: "Day and night", fact: "Algae growing in its fur adds camouflage and supports a miniature ecosystem." },
  "Suricata suricatta": { diet: "Insects, reptiles, eggs", lifespan: "8–12 years", size: "25–35 cm", activity: "Daytime", fact: "Group members take turns standing guard and use distinct calls for different threats." },
  "Orcinus orca": { diet: "Fish, seals, whales", lifespan: "50–80 years", size: "6–9 metres", activity: "Day and night", fact: "Different orca communities have unique dialects and hunting traditions passed between generations." },
  "Crocuta crocuta": { diet: "Large mammals, carrion", lifespan: "12–25 years", size: "95–165 cm", activity: "Mostly nocturnal", fact: "Hyenas are skilled hunters with complex matriarchal societies, not simply scavengers." },
  "Ceratotherium simum": { diet: "Grasses", lifespan: "40–50 years", size: "3.4–4.2 metres", activity: "Dawn and dusk", fact: "The name white rhino likely comes from a word describing its wide, grass-cropping mouth." },
  "Ovis canadensis": { diet: "Grasses, shrubs", lifespan: "10–15 years", size: "1.5–1.8 metres", activity: "Daytime", fact: "Rams collide horns at high speed, protected by specialized skull and neck structures." },
  "Oreamnos americanus": { diet: "Grasses, mosses, shrubs", lifespan: "12–15 years", size: "1.2–1.8 metres", activity: "Daytime", fact: "Split hooves with rubbery pads provide remarkable grip on near-vertical rock." },
  "Capra ibex": { diet: "Alpine grasses", lifespan: "15–20 years", size: "1.2–1.7 metres", activity: "Dawn and dusk", fact: "Ibex can climb steep dam walls to reach mineral-rich salt deposits." },
  "Ailurus fulgens": { diet: "Mostly bamboo", lifespan: "8–12 years", size: "50–64 cm", activity: "Dawn and dusk", fact: "A false thumb—an enlarged wrist bone—helps the red panda grip bamboo stems." },
  "Gorilla gorilla gorilla": { diet: "Fruit, leaves, shoots", lifespan: "35–40 years", size: "1.4–1.8 metres", activity: "Daytime", fact: "Gorillas maintain strong family bonds and communicate using gestures, calls, and facial expressions." },
  "Fratercula arctica": { diet: "Small fish", lifespan: "20–30 years", size: "26–29 cm", activity: "Daytime", fact: "Backward-facing mouth spines let puffins hold many fish while continuing to hunt." },
  "Alces alces": { diet: "Leaves, twigs, aquatic plants", lifespan: "15–20 years", size: "1.4–2.1 m tall", activity: "Dawn and dusk", fact: "Moose are powerful swimmers and can dive several metres to feed on aquatic plants." },
  "Pelecanus occidentalis": { diet: "Fish", lifespan: "15–25 years", size: "1–1.5 metres", activity: "Daytime", fact: "Brown pelicans plunge-dive from the air, using expandable throat pouches to scoop fish." },
  "Panthera leo": { diet: "Antelope, zebra, buffalo", lifespan: "10–14 years", size: "1.7–2.5 metres", activity: "Mostly nocturnal", fact: "Lions are the most social cats, living in cooperative family groups called prides." },
  "Hippopotamus amphibius": { diet: "Grasses", lifespan: "40–50 years", size: "3–5 metres", activity: "Mostly nocturnal", fact: "Hippos produce a natural reddish skin secretion that helps protect against sun and microbes." },
  "Diceros bicornis": { diet: "Leaves, shoots, shrubs", lifespan: "35–50 years", size: "3–3.8 metres", activity: "Dawn and dusk", fact: "A pointed, prehensile upper lip helps black rhinos select leaves and twigs." },
  "Ailuropoda melanoleuca": { diet: "Bamboo", lifespan: "15–20 years", size: "1.2–1.9 metres", activity: "Dawn and dusk", fact: "A giant panda spends up to 14 hours a day eating enough bamboo to survive." },
  "Phoca vitulina": { diet: "Fish, squid, crustaceans", lifespan: "25–35 years", size: "1.2–1.9 metres", activity: "Day and night", fact: "Sensitive whiskers can track the water trails left behind by swimming fish." },
  "Macaca fuscata": { diet: "Fruit, leaves, insects", lifespan: "25–32 years", size: "47–60 cm", activity: "Daytime", fact: "Some groups learned to warm themselves in hot springs, a behavior passed culturally." },
  "Varanus komodoensis": { diet: "Deer, pigs, carrion", lifespan: "Around 30 years", size: "2–3 metres", activity: "Daytime", fact: "Komodo dragons combine serrated teeth, venom, and powerful tracking senses when hunting." },
  "Okapia johnstoni": { diet: "Leaves, buds, fruit", lifespan: "20–30 years", size: "1.9–2.5 metres", activity: "Daytime", fact: "The okapi is the giraffe's closest living relative despite its zebra-like leg stripes." },
  "Connochaetes taurinus": { diet: "Short grasses", lifespan: "15–20 years", size: "1.7–2.4 metres", activity: "Daytime", fact: "Vast herds follow seasonal rains in one of the planet's largest land migrations." },
  "Aptenodytes forsteri": { diet: "Fish, krill, squid", lifespan: "15–20 years", size: "100–130 cm", activity: "Day and night", fact: "Males incubate a single egg on their feet through the Antarctic winter without feeding." },
  "Ambystoma mexicanum": { diet: "Worms, insects, small fish", lifespan: "10–15 years", size: "15–30 cm", activity: "Mostly nocturnal", fact: "Unlike most amphibians, axolotls never fully metamorphose and keep their feathery gills for life." },
  "Manis pentadactyla": { diet: "Ants and termites", lifespan: "Unknown in the wild", size: "40–60 cm", activity: "Nocturnal", fact: "Its keratin scales are the most trafficked mammal product in the world." },
  "Ornithorhynchus anatinus": { diet: "Insect larvae, shrimp", lifespan: "10–17 years", size: "38–60 cm", activity: "Dawn and dusk", fact: "The male platypus delivers venom through a spur on its hind leg, and it can sense prey through electroreception." },
  "Sphyrna mokarran": { diet: "Rays, squid, crustaceans", lifespan: "20–30 years", size: "3.5–6 metres", activity: "Day and night", fact: "Its wide head improves its vision and gives extra space for the electroreceptors it uses to find prey." },
  "Vulpes lagopus": { diet: "Lemmings, birds, fish", lifespan: "3–6 years", size: "46–68 cm", activity: "Dawn and dusk", fact: "Its coat changes from white in winter to brown in summer, and it can survive temperatures below −50°C." },
  "Sarcophilus harrisii": { diet: "Carrion, small mammals, birds", lifespan: "5–6 years", size: "57–65 cm", activity: "Nocturnal", fact: "Its powerful bite is stronger per kilogram than any other mammal's, and it can eat up to 40% of its body weight in one sitting." },
  "Trichechus manatus": { diet: "Seagrass, aquatic plants", lifespan: "40–60 years", size: "3–4 metres", activity: "Day and night", fact: "Manatees are strict herbivores and can eat up to 10% of their body weight in plants every day." },
  "Rhincodon typus": { diet: "Plankton, small fish", lifespan: "70–100 years", size: "Up to 14 m", activity: "Day and night", fact: "The largest fish in the sea feeds mainly on some of the smallest organisms." },
  "Balaenoptera musculus": { diet: "Krill", lifespan: "80–90 years", size: "24–30 metres", activity: "Migratory", fact: "Its heart can weigh as much as a small car." },
  "Carcharodon carcharias": { diet: "Fish, seals, sea turtles", lifespan: "30–70 years", size: "4–6 metres", activity: "Day and night", fact: "Great whites can detect a single drop of blood in a swimming pool–sized volume of water." },
  "Monodon monoceros": { diet: "Halibut, squid, shrimp", lifespan: "25–50 years", size: "4–5.5 metres", activity: "Day and night", fact: "The narwhal's tusk is an elongated tooth packed with sensory nerves." },
  "Delphinapterus leucas": { diet: "Fish, squid, crustaceans", lifespan: "30–50 years", size: "3–5.5 metres", activity: "Day and night", fact: "Belugas use a flexible melon on their forehead to change the shape of echolocation clicks." },
  "Mobula birostris": { diet: "Plankton, small fish", lifespan: "40+ years", size: "Up to 7 m wide", activity: "Day and night", fact: "Giant manta rays can recognize themselves in a mirror." },
  "Cyanea capillata": { diet: "Plankton, small fish", lifespan: "1 year", size: "Up to 2 m bell", activity: "Drifting", fact: "Its trailing tentacles can stretch over 30 metres." },
  "Eretmochelys imbricata": { diet: "Sponges, algae", lifespan: "30–50 years", size: "60–100 cm", activity: "Day and night", fact: "Hawksbills help coral reefs by grazing on sponges that compete with corals." },
  "Phycodurus eques": { diet: "Tiny crustaceans", lifespan: "5–7 years", size: "20–35 cm", activity: "Daytime", fact: "Its leaf-like lobes are not for swimming—they provide camouflage." },
  "Tridacna gigas": { diet: "Algae via photosynthesis", lifespan: "100+ years", size: "Up to 1.2 m", activity: "Daytime", fact: "A giant clam can weigh more than 200 kg." },
  "Panthera tigris altaica": { diet: "Deer, wild boar", lifespan: "10–15 years", size: "2.5–3.3 metres", activity: "Mostly nocturnal", fact: "Amur tigers have the thickest fur and palest coats of any tiger." },
  "Neofelis nebulosa": { diet: "Monkeys, deer, birds", lifespan: "12–15 years", size: "60–110 cm", activity: "Nocturnal", fact: "Clouded leopards have the longest canines relative to body size of any big cat." },
  "Chrysocyon brachyurus": { diet: "Fruit, rodents, birds", lifespan: "12–15 years", size: "Up to 1.3 m body", activity: "Dawn and dusk", fact: "Despite its fox-like look, the maned wolf is not a fox or a wolf—it has its own genus." },
  "Myrmecophaga tridactyla": { diet: "Ants, termites", lifespan: "14–16 years", size: "Up to 2.2 m total", activity: "Day and night", fact: "Its tongue can flick in and out 150 times per minute." },
  "Gulo gulo": { diet: "Carrion, rodents, birds", lifespan: "7–12 years", size: "65–105 cm", activity: "Day and night", fact: "Wolverines can crush frozen bone with their powerful jaws." },
  "Daubentonia madagascariensis": { diet: "Insects, seeds, fruit", lifespan: "20+ years", size: "36–44 cm", activity: "Nocturnal", fact: "The aye-aye uses a long, thin middle finger to tap on wood and listen for grubs." },
  "Saiga tatarica": { diet: "Grasses, shrubs", lifespan: "6–10 years", size: "100–140 cm", activity: "Daytime", fact: "Its bizarre nose filters dust and warms cold air in extreme steppe weather." },
  "Vultur gryphus": { diet: "Carrion", lifespan: "50–70 years", size: "2.8–3.3 m wingspan", activity: "Daytime", fact: "Andean condors can soar for hours without flapping their wings." },
  "Nestor notabilis": { diet: "Seeds, fruit, insects, carrion", lifespan: "15–20 years", size: "46–50 cm", activity: "Daytime", fact: "Kea parrots are famous for solving puzzles and interacting with human objects." },
  "Mellisuga helenae": { diet: "Flower nectar, insects", lifespan: "3–5 years", size: "5–6 cm", activity: "Daytime", fact: "The bee hummingbird is the smallest bird in the world and beats its wings up to 80 times per second." },
  "Crocodylus niloticus": { diet: "Fish, birds, mammals", lifespan: "50–80 years", size: "4–5 metres", activity: "Mostly nocturnal", fact: "Nile crocodiles can wait motionless for hours, then explode into action." },
  "Gavialis gangeticus": { diet: "Fish", lifespan: "40–60 years", size: "4–6 metres", activity: "Daytime", fact: "Its long, narrow snout is adapted for catching fish in river currents." },
  "Pteronura brasiliensis": { diet: "Fish, crabs, small caimans", lifespan: "10–15 years", size: "1.5–1.8 metres", activity: "Daytime", fact: "Giant otters live in tight family groups and defend territories vocally." },
};

type ExtinctSpecies = { name: string; scientific: string; year: string; region: string; cause: string; relative: string; };

const extinctSpecies: ExtinctSpecies[] = [
  { name: "Dodo", scientific: "Raphus cucullatus", year: "1681", region: "Mauritius, Indian Ocean", cause: "Introduced rats, pigs, and monkeys destroyed nests and eggs; sailors hunted adults for food.", relative: "Nicobar pigeon" },
  { name: "Steller's sea cow", scientific: "Hydrodamalis gigas", year: "1768", region: "Commander Islands, Bering Sea", cause: "Hunted to extinction within 27 years of its discovery by European sailors for meat and oil.", relative: "Dugong" },
  { name: "Great auk", scientific: "Pinguinus impennis", year: "1844", region: "North Atlantic coastlines", cause: "Centuries of hunting for meat, feathers, and oil — the last pair was killed on Eldey Island.", relative: "Razorbill" },
  { name: "Quagga", scientific: "Equus quagga quagga", year: "1883", region: "South Africa", cause: "Hunted by settlers and farmers; the last captive died at Amsterdam Zoo.", relative: "Plains zebra" },
  { name: "Passenger pigeon", scientific: "Ectopistes migratorius", year: "1914", region: "North America", cause: "Commercial hunting and mass deforestation of the roosting forests it depended on.", relative: "Mourning dove" },
  { name: "Carolina parakeet", scientific: "Conuropsis carolinensis", year: "1918", region: "Eastern United States", cause: "Deforestation and shooting as an agricultural pest; the last known bird died in Cincinnati Zoo.", relative: "Sun parakeet" },
  { name: "Thylacine", scientific: "Thylacinus cynocephalus", year: "1936", region: "Tasmania, Australia", cause: "Government-funded bounty hunting and habitat loss; the last captive died in Hobart Zoo.", relative: "Tasmanian devil" },
  { name: "Toolache wallaby", scientific: "Notamacropus greyi", year: "1943", region: "South Australia", cause: "Habitat conversion to pasture and hunting; the last captive individual died in 1939.", relative: "Red-necked wallaby" },
  { name: "Caribbean monk seal", scientific: "Neomonachus tropicalis", year: "1952", region: "Caribbean Sea and Gulf of Mexico", cause: "Overhunting for oil and skin, and competition with fisheries.", relative: "Hawaiian monk seal" },
  { name: "Japanese sea lion", scientific: "Zalophus japonicus", year: "1974", region: "Sea of Japan and Korean peninsula", cause: "Whaling and commercial hunting; the last confirmed sighting was in 1974.", relative: "California sea lion" },
  { name: "Golden toad", scientific: "Incilius periglenes", year: "1989", region: "Monteverde, Costa Rica", cause: "Climate-driven chytrid fungus and shifting cloud forest conditions.", relative: "Common toad" },
  { name: "Pyrenean ibex", scientific: "Capra pyrenaica pyrenaica", year: "2000", region: "Pyrenees, Spain and France", cause: "Poaching and inability to compete for food with domestic livestock. Celia, the last known, was found dead under a fallen tree.", relative: "Alpine ibex" },
  { name: "Baiji", scientific: "Lipotes vexillifer", year: "2006", region: "Yangtze River, China", cause: "Industrial pollution, ship traffic, and bycatch — declared functionally extinct after a six-week expedition found none.", relative: "Amazon river dolphin" },
  { name: "Christmas Island pipistrelle", scientific: "Pipistrellus murrayi", year: "2009", region: "Christmas Island, Australia", cause: "Unknown ecological cause, possibly invasive species and disease; the last call was recorded in 2009.", relative: "Soprano pipistrelle" },
  { name: "Western black rhinoceros", scientific: "Diceros bicornis longipes", year: "2011", region: "Cameroon, Central Africa", cause: "Poaching for horn, driven by international demand and decades of under-protection.", relative: "Black rhinoceros" },
  { name: "Pinta Island tortoise", scientific: "Chelonoidis abingdonii", year: "2012", region: "Galápagos Islands, Ecuador", cause: "Introduced goats destroyed the vegetation it fed on; the last known individual, Lonesome George, died in captivity.", relative: "Galápagos giant tortoise" },
];

const quizQuestionBank = [
  { question: "Which creature has existed for more than 500 million years?", options: ["Moon jelly", "Snow leopard", "Toco toucan", "Red fox"], answer: 0, fact: "Jellyfish predate dinosaurs by hundreds of millions of years." },
  { question: "Which animal is the fastest runner on land?", options: ["Cheetah", "Kangaroo", "Bengal tiger", "African elephant"], answer: 0, fact: "A cheetah can accelerate to around 100 km/h in only a few seconds." },
  { question: "A humpback whale's song can travel across...", options: ["A small reef", "Entire ocean basins", "Only 100 metres", "Fresh water"], answer: 1, fact: "Low-frequency whale calls can travel immense distances through the ocean." },
  { question: "Which animal can independently move both eyes?", options: ["Snowy owl", "Chameleon", "Sea turtle", "Raccoon"], answer: 1, fact: "A chameleon's eyes can scan two different directions at the same time." },
  { question: "What is the largest animal in this living archive?", options: ["Polar bear", "African elephant", "Blue whale", "Manta ray"], answer: 2, fact: "The blue whale is the largest animal known to have ever lived." },
  { question: "Which animal changes skin color to communicate and regulate heat?", options: ["Green iguana", "Chameleon", "Alligator", "Sea turtle"], answer: 1, fact: "Chameleons change color for communication, temperature control, and camouflage." },
  { question: "Which bird cannot fly but is an exceptional swimmer?", options: ["Flamingo", "Snowy owl", "Adélie penguin", "Scarlet macaw"], answer: 2, fact: "Penguin wings evolved into powerful flippers that propel them through water." },
  { question: "Which animal carries its young in a pouch?", options: ["Koala", "Red fox", "Raccoon", "Cheetah"], answer: 0, fact: "Koalas are marsupials, and newborn joeys continue developing inside a pouch." },
  { question: "Which species has three hearts and blue blood?", options: ["Manta ray", "Octopus", "Reef shark", "Moon jelly"], answer: 1, fact: "An octopus has two hearts for its gills and one that circulates blood around its body." },
  { question: "Which animal has fingerprints remarkably similar to humans?", options: ["Koala", "Polar bear", "Dolphin", "Kangaroo"], answer: 0, fact: "Koala fingerprints are so human-like that they can be difficult to distinguish." },
  { question: "Which species is famous for building complex underwater gardens?", options: ["Seahorse", "Dolphin", "Octopus", "Alligator"], answer: 2, fact: "Some octopuses arrange shells, stones, and other objects around their dens." },
  { question: "Which land animal has the largest ears in this archive?", options: ["African elephant", "Red fox", "Giraffe", "Kangaroo"], answer: 0, fact: "An African elephant's huge ears help release body heat in warm climates." },
  { question: "Which animal can sleep while continuing to swim?", options: ["Sea turtle", "Dolphin", "Manta ray", "Penguin"], answer: 1, fact: "Dolphins rest one half of their brain at a time so they can surface to breathe." },
  { question: "Which is the largest fish in the ocean?", options: ["Great white shark", "Whale shark", "Giant manta ray", "Blue whale"], answer: 1, fact: "Whale sharks are fish, not whales, and can reach 14 metres long." },
  { question: "Which animal has a tusk that is actually an elongated tooth?", options: ["Narwhal", "Beluga whale", "Walrus", "Orca"], answer: 0, fact: "The narwhal's spiral tusk is a sensory tooth packed with nerves." },
  { question: "Which reptile has a long, narrow snout adapted for catching fish?", options: ["Nile crocodile", "Gharial", "Komodo dragon", "Green iguana"], answer: 1, fact: "The gharial's thin snout reduces water resistance when sweeping sideways for fish." },
  { question: "Which animal is the smallest bird in the world?", options: ["Bee hummingbird", "Kea", "Atlantic puffin", "Swallowtail butterfly"], answer: 0, fact: "The bee hummingbird is only 5–6 cm long and weighs less than a coin." },
] as const;

function createQuiz() {
  return [...quizQuestionBank].sort(() => Math.random() - 0.5).slice(0, 5).map((question) => {
    const shuffledOptions = question.options.map((option, index) => ({ option, correct: index === question.answer })).sort(() => Math.random() - 0.5);
    return { question: question.question, options: shuffledOptions.map(({ option }) => option), answer: shuffledOptions.findIndex(({ correct }) => correct), fact: question.fact };
  });
}

const habitatNotes = {
  Land: "Adapted to life across solid ground, this species reads scent, sound, and movement with extraordinary precision.",
  Ocean: "Shaped by currents and pressure, this species moves through a world where light, distance, and sound behave differently.",
  Air: "Built around lightness and control, this species connects distant ecosystems through movement, migration, and flight.",
  Wetlands: "Living at the meeting point of land and water, this species depends on one of the planet's richest and most fragile habitats.",
} as const;

const ecosystemRoles = {
  Land: "Land animals shape vegetation, move nutrients, disperse seeds, control prey populations, and create habitat for other life.",
  Ocean: "Marine species move energy through the food web and help cycle carbon and nutrients between the surface and deep ocean.",
  Air: "Flying species connect distant habitats by pollinating plants, dispersing seeds, controlling insects, and moving nutrients.",
  Wetlands: "Wetland species maintain waterways, regulate prey, move seeds, and support ecosystems that store water and carbon.",
} as const;

function conservationContext(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes("critically endangered")) return "This species faces an extremely high risk of extinction in the wild. Habitat protection and direct recovery programs are urgent.";
  if (normalized.includes("endangered")) return "This species faces a very high risk of extinction. Protecting connected habitat and reducing human-caused mortality are essential.";
  if (normalized.includes("vulnerable") || normalized.includes("threatened")) return "Populations are under significant pressure. Monitoring, habitat conservation, and reducing exploitation can prevent further decline.";
  if (normalized.includes("data deficient") || normalized.includes("unknown")) return "Scientists do not yet have enough evidence to measure population health confidently. Field research is a conservation priority.";
  if (normalized.includes("recovered") || normalized.includes("recovering")) return "Conservation action has improved this population, demonstrating that legal protection and habitat restoration can work.";
  return "Populations are currently considered relatively secure, but long-term monitoring and healthy habitat remain important.";
}

type FieldNote = {
  id: string; label: string; title: string; subtitle: string; readTime: string; image: string;
  species: string; region: string; status: string; lead: string; paragraphs: string[]; quote: string;
  lesson1Title: string; lesson1Body: string; lesson1Steps: [string, string, string][];
  lesson2Title: string; lesson2Body: string; lesson2List: [string, string][];
  glossary: [string, string][]; facts: [string, string][];
};

const fieldNotes: FieldNote[] = [
  {
    id: "fn-001", label: "FIELD NOTE 001 · OKAVANGO DELTA", title: "Ghosts of the", subtitle: "flooded forest.", readTime: "8 minute read", image: leopard, species: "Panthera pardus", region: "Okavango floodplain", status: "Vulnerable",
    lead: "At the place where the river becomes forest, a spotted shadow moves between roots and reflected light.",
    paragraphs: [
      "Seasonal floods transform vast areas of rainforest into a shifting aquatic world. Trails disappear, scent marks wash away, and familiar hunting grounds become channels. The animals that remain must read an entirely different map.",
      "Camera traps reveal how adaptable large cats can be. They travel along fallen trunks, rest on elevated ground, and time their movement with the retreating water. Every image is a fragment of a much larger story—one that unfolds mostly beyond human sight.",
      "Connected forest gives wildlife room to respond to fire, flood, drought, and human pressure. Conservation here is not only about isolated reserves. It is about preserving living corridors across an ecosystem that never stops changing.",
    ],
    quote: "To protect a species, we must protect the routes it has not yet needed to take.",
    lesson1Title: "How a floodplain works",
    lesson1Body: "A floodplain is low-lying land that regularly receives water from a river. In the Okavango, seasonal water spreads across grassland and woodland instead of flowing directly into the sea. This pulse creates temporary channels, replenishes soil, and concentrates fish, antelope, birds, and predators around changing resources.",
    lesson1Steps: [["01", "RAIN", "Water falls hundreds of kilometres upstream."], ["02", "FLOOD", "Slow-moving water spreads across the delta."], ["03", "RENEWAL", "Nutrients support a burst of biological activity."]],
    lesson2Title: "Why predators matter",
    lesson2Body: "Large predators influence where herbivores feed and how long they remain in one place. This can prevent intense grazing in vulnerable areas and helps vegetation recover. Their presence also indicates that the ecosystem still has enough connected habitat and prey to support a complex food web.",
    lesson2List: [["POPULATION", "Predators can prevent any one prey species from becoming overly abundant."], ["BEHAVIOR", "The risk of predation changes when and where herbivores feed."], ["BIODIVERSITY", "Balanced food webs create opportunities for more species to coexist."]],
    glossary: [["Wildlife corridor", "A connected route that lets animals move safely between habitats."], ["Camera trap", "A motion-triggered camera used to observe wildlife without a person present."], ["Trophic cascade", "Changes that move through a food web when predators increase or decline."]],
    facts: [["12 KM", "DAILY RANGE"], ["58%", "FOREST COVER"], ["03:42", "CAMERA CAPTURE"]],
  },
  {
    id: "fn-002", label: "FIELD NOTE 002 · HIMALAYAS", title: "The ghost", subtitle: "above the clouds.", readTime: "6 minute read", image: getAnimalImage("Snow leopard"), species: "Panthera uncia", region: "Himalayan high ranges", status: "Vulnerable",
    lead: "Above the tree line, where oxygen thins and the wind never rests, a pale shape moves across cliffs like weather.",
    paragraphs: [
      "Snow leopards inhabit some of the most extreme terrain on Earth, ranging across alpine meadows, rocky cliffs, and frozen ravines. Their wide paws distribute weight across deep snow, while a long, thick tail helps balance on near-vertical ledges.",
      "Because they are solitary and perfectly camouflaged, wild snow leopards are almost never seen. Researchers rely on camera traps and tracks in the snow to estimate how populations move across borderless mountain corridors.",
      "Local herders and conservation groups are working together to reduce conflict and protect the high-altitude prey species—such as ibex and blue sheep—that snow leopards depend on.",
    ],
    quote: "The mountain does not reveal its rarest hunters. It simply leaves footprints in snow.",
    lesson1Title: "Life in thin air",
    lesson1Body: "High-altitude predators have enlarged chests, powerful hearts, and dense fur adapted to cold, low-oxygen conditions. Their prey migrates vertically with the seasons, forcing predators to roam across vast mountain territories.",
    lesson1Steps: [["01", "SNOWLINE", "Prey follows melting snow to high summer pastures."], ["02", "LEDGES", "Steep cliffs provide ambush cover and secure resting sites."], ["03", "DESCENT", "Cold seasons push life back toward lower valleys."]],
    lesson2Title: "Why corridors matter",
    lesson2Body: "Mountain ranges cross national borders. Protecting connected high-altitude habitat ensures that snow leopards can find mates, follow prey, and avoid inbreeding.",
    lesson2List: [["RANGE", "Single cats can patrol hundreds of square kilometres."], ["CONNECTIVITY", "Safe passes allow movement between isolated valleys."], ["COEXISTENCE", "Community programs reduce livestock conflict."]],
    glossary: [["Alpine zone", "The high mountain region above the tree line."], ["Camera trap", "A remote camera triggered by movement."], ["Home range", "The territory an animal regularly patrols."]],
    facts: [["5,500 M", "MAX ALTITUDE"], ["1 M", "TAIL LENGTH"], ["3,500+", "WILD POPULATION"]],
  },
  {
    id: "fn-003", label: "FIELD NOTE 003 · PACIFIC OCEAN", title: "Songs across", subtitle: "the deep.", readTime: "7 minute read", image: getAnimalImage("Humpback whale"), species: "Megaptera novaeangliae", region: "Pacific migration routes", status: "Recovering",
    lead: "For half the year they feed in cold, rich waters. For the other half they travel thousands of kilometres to breed beneath tropical skies.",
    paragraphs: [
      "Humpback whales make some of the longest migrations of any mammal. Their journeys connect polar feeding grounds with warm, shallow breeding lagoons, passing through shipping lanes and coastal waters.",
      "Males sing long, structured songs that evolve over time and can carry for great distances underwater. Scientists study these songs as cultural markers that change across populations and seasons.",
      "After severe declines from commercial whaling, humpback populations have recovered in many ocean basins—a rare conservation success built on international protection.",
    ],
    quote: "A whale song is a message written in water, heard across an entire ocean.",
    lesson1Title: "How migration works",
    lesson1Body: "Humpbacks feed heavily on krill and small fish in cold, nutrient-rich seas, building blubber reserves. They then fast for much of the time in warmer breeding grounds, relying on stored energy.",
    lesson1Steps: [["01", "FEED", "Summer feeding in cold, productive waters."], ["02", "TRAVEL", "Long-distance migration across ocean basins."], ["03", "BREED", "Warm lagoons provide shelter for calves."]],
    lesson2Title: "Why sound matters",
    lesson2Body: "In the ocean, light fades quickly, but sound travels for great distances. Whales use vocalizations to communicate, navigate, and maintain social bonds across dark water.",
    lesson2List: [["COMMUNICATION", "Songs share information across many kilometres."], ["SHIPPING", "Noise pollution can mask whale calls and disrupt behavior."], ["RECOVERY", "Protected migration routes help populations rebound."]],
    glossary: [["Baleen", "Keratin plates used to filter small prey from seawater."], ["Migration corridor", "A route used repeatedly by animals moving between regions."], ["Song", "A structured sequence of sounds repeated by male humpbacks."]],
    facts: [["8,000 KM", "MIGRATION"], ["30 T", "ADULT WEIGHT"], ["20 MIN", "DIVE TIME"]],
  },
  {
    id: "fn-004", label: "FIELD NOTE 004 · NORTHERN EURASIA", title: "The silent", subtitle: "hunter of midnight.", readTime: "6 minute read", image: getAnimalImage("Eurasian eagle-owl"), species: "Bubo bubo", region: "Eurasian forests and cliffs", status: "Stable",
    lead: "At dusk, a shadow leaves the cliff edge without a sound. The forest below does not hear it coming.",
    paragraphs: [
      "The Eurasian eagle-owl is one of the largest owls in the world. Its wing feathers have specialized fringed edges that break up airflow, allowing it to glide nearly silently toward prey.",
      "Large yellow eyes gather the faintest remaining light, while asymmetrical ear openings help pinpoint the smallest rustle in darkness. It can hunt mammals, birds, and even other raptors.",
      "Cliffs and rocky outcrops provide secure nesting sites away from ground predators. Where undisturbed, eagle-owls can live for decades in the same territory.",
    ],
    quote: "Silence is not the absence of movement. For an owl, silence is the strategy.",
    lesson1Title: "Engineering silence",
    lesson1Body: "An owl's flight feathers have comb-like edges and a soft upper surface. These structures reduce turbulence, muting the sound of the wingbeat so prey does not detect the approach.",
    lesson1Steps: [["01", "LAUNCH", "The owl drops quietly from a high perch."], ["02", "GLIDE", "Fringed feathers dampen sound in flight."], ["03", "STRIKE", "Prey is caught before it registers the movement."]],
    lesson2Title: "Night senses",
    lesson2Body: "Large eyes and offset ears turn darkness into an advantage. Owls can locate prey using sight and sound even when conditions seem completely dark to humans.",
    lesson2List: [["VISION", "Large pupils gather scarce light."], ["HEARING", "Asymmetrical ears help pinpoint sound direction."], ["TERRITORY", "Pairs often remain in the same nesting cliffs year after year."]],
    glossary: [["Nocturnal", "Active primarily at night."], ["Fringed feathers", "Specialized feather edges that reduce flight noise."], ["Raptor", "A bird of prey that hunts with talons."]],
    facts: [["4 KG", "ADULT WEIGHT"], ["1.8 M", "WINGSPAN"], ["20+ YRS", "LIFESPAN"]],
  },
  {
    id: "fn-005", label: "FIELD NOTE 005 · NORTH AMERICA", title: "Forests built", subtitle: "by teeth.", readTime: "7 minute read", image: getAnimalImage("North American beaver"), species: "Castor canadensis", region: "Northern wetlands", status: "Stable",
    lead: "A river does not need a dam to become a wetland. Sometimes, all it takes is a pair of beavers that decide to stay.",
    paragraphs: [
      "Beavers gnaw through trees, drag branches into rivers, and pack mud and sticks into intricate dams. Behind these barriers, water slows and spreads, creating ponds, marshes, and channels that support many other species.",
      "A single beaver family can transform kilometres of stream. Their dams trap sediment, filter water, recharge groundwater, and create fire breaks in dry landscapes.",
      "Long after a beaver pond fills with sediment and becomes a meadow, its legacy remains in the rich soil and the network of wetlands it created.",
    ],
    quote: "A beaver does not adapt to the wetland. It builds the wetland.",
    lesson1Title: "How a beaver dam works",
    lesson1Body: "Beavers use branches, stones, and mud to slow water flow. The pond behind the dam provides safe water access and a place to anchor their lodge, while the slowed water spreads into surrounding soil.",
    lesson1Steps: [["01", "FELL", "Beavers cut trees and drag branches to the water."], ["02", "DAM", "Branches and mud slow the current."], ["03", "WETLAND", "A pond and marsh form, supporting new life."]],
    lesson2Title: "Ecosystem engineers",
    lesson2Body: "Beavers are one of the clearest examples of an animal reshaping its environment. Their work benefits fish, amphibians, waterfowl, and plants that depend on slow-moving water.",
    lesson2List: [["WATER STORAGE", "Ponds hold water through dry seasons."], ["HABITAT", "Wetlands shelter fish, birds, and amphibians."], ["CARBON", "Sediment trapped in ponds stores carbon in wet soils."]],
    glossary: [["Lodge", "The beavers' domed home built from branches and mud."], ["Ecosystem engineer", "An animal that alters its habitat in ways that affect other species."], ["Watershed", "All the land that drains water into a particular river or lake."]],
    facts: [["100+ M", "DAM LENGTH"], ["5 MIN", "UNDERWATER"], ["12 YRS", "AVG LIFESPAN"]],
  },
  {
    id: "fn-006", label: "FIELD NOTE 006 · ARCTIC SEA ICE", title: "The last", subtitle: "ice hunters.", readTime: "7 minute read", image: getAnimalImage("Polar bear"), species: "Ursus maritimus", region: "Arctic sea ice", status: "Vulnerable",
    lead: "The polar bear is not a creature of the land. It belongs to the ice—a shifting white platform above a dark, cold sea.",
    paragraphs: [
      "Polar bears rely on sea ice as a platform for hunting seals. They travel long distances across frozen ocean, waiting at breathing holes and patrolling pressure ridges.",
      "As Arctic sea ice declines and breaks up earlier in the season, bears face longer periods on land without access to their primary food source. This impacts body condition, cub survival, and reproduction.",
      "Conservation efforts focus on reducing greenhouse gas emissions while protecting critical denning areas and managing human-wildlife encounters in northern settlements.",
    ],
    quote: "The ice is not just a habitat. For the polar bear, it is the ground beneath its entire world.",
    lesson1Title: "Hunting on ice",
    lesson1Body: "Polar bears rely on frozen seawater to reach seals. They use their excellent sense of smell to locate seal breathing holes and wait patiently for the animal to surface.",
    lesson1Steps: [["01", "SEARCH", "Bears follow scent across wind-packed ice."], ["02", "WAIT", "They stand motionless beside breathing holes."], ["03", "STRIKE", "A seal surfacing becomes a rare, high-energy meal."]],
    lesson2Title: "Why sea ice matters",
    lesson2Body: "Polar bears are specialized seal hunters. When ice disappears, they cannot hunt effectively on land and must rely on stored fat reserves.",
    lesson2List: [["ICE LOSS", "Earlier melting reduces hunting time each season."], ["DENNING", "Snow caves protect mothers and newborn cubs."], ["RANGE", "Bears can roam hundreds of kilometres across frozen seas."]],
    glossary: [["Sea ice", "Frozen seawater that floats on the ocean's surface."], ["Pressure ridge", "A line of broken ice pushed upward by moving floes."], ["Denning", "Shelter used by a mother bear to give birth and nurse cubs."]],
    facts: [["3 M", "STANDING HEIGHT"], ["600 KG", "ADULT WEIGHT"], ["30+ KM", "SWIM RANGE"]],
  },
  {
    id: "fn-007", label: "FIELD NOTE 007 · CENTRAL CHINA", title: "A giant", subtitle: "returns.", readTime: "6 minute read", image: getAnimalImage("Giant panda"), species: "Ailuropoda melanoleuca", region: "Chinese bamboo forests", status: "Vulnerable",
    lead: "In misty mountain forests, a black-and-white giant sits among bamboo, proving that conservation can change the story.",
    paragraphs: [
      "Giant pandas are specialized bamboo eaters, spending much of their day eating. Their ancestors were carnivores, but today bamboo makes up almost their entire diet.",
      "Because bamboo provides little energy, pandas move slowly and rest often. Protecting large connected areas of bamboo forest is essential for their survival.",
      "Decades of habitat protection, reserve networks, and breeding efforts have helped panda populations stabilize and recover in parts of their range.",
    ],
    quote: "Conservation is not only about saving a species. It is about keeping the forest whole.",
    lesson1Title: "A bamboo specialist",
    lesson1Body: "Pandas have evolved strong jaws and enlarged wrist bones that work like a thumb to grip bamboo stems. Despite this, their digestive system still resembles that of a carnivore.",
    lesson1Steps: [["01", "FOREST", "Bamboo grows in dense mountain forests."], ["02", "FEEDING", "Pandas spend up to 14 hours a day eating."], ["03", "CORRIDORS", "Connected bamboo zones allow populations to mix."]],
    lesson2Title: "Why reserves work",
    lesson2Body: "Protected areas give pandas safe habitat and allow their populations to recover. Protecting umbrella species like pandas also shelters many other forest plants and animals.",
    lesson2List: [["UMBRELLA SPECIES", "Panda conservation protects entire forest ecosystems."], ["HABITAT CONNECTIVITY", "Corridors link isolated bamboo patches."], ["MONITORING", "Camera traps and DNA surveys track population recovery."]],
    glossary: [["Umbrella species", "A species whose protection indirectly protects many others."], ["Bamboo forest", "A forest dominated by fast-growing bamboo plants."], ["Reserve network", "A connected system of protected natural areas."]],
    facts: [["14 HR", "DAILY EATING"], ["1,800+", "WILD PANDAS"], ["6 MM", "WRIST BONE"]],
  },
  {
    id: "fn-008", label: "FIELD NOTE 008 · CORAL SEAS", title: "Architects", subtitle: "of the reef.", readTime: "7 minute read", image: getAnimalImage("Green sea turtle"), species: "Chelonia mydas", region: "Tropical seagrass and reefs", status: "Endangered",
    lead: "Below tropical waves, turtles graze seagrass meadows and glide between coral walls, linking distant shores across generations.",
    paragraphs: [
      "Green sea turtles travel between feeding grounds and nesting beaches across thousands of kilometres. Females return to the beaches where they hatched, navigating using ocean currents and magnetic cues.",
      "By grazing seagrass, turtles keep meadows healthy and productive. These underwater grasslands support fish, rays, and countless invertebrates.",
      "Protecting nesting beaches, reducing plastic pollution, and preventing accidental capture in fishing gear are critical to keeping sea turtle populations alive.",
    ],
    quote: "A turtle crosses an ocean to lay eggs on a beach it remembers from birth.",
    lesson1Title: "How a reef stays alive",
    lesson1Body: "Coral reefs depend on clean water, stable temperatures, and a healthy food web. Grazing species like turtles and fish prevent algae from smothering corals.",
    lesson1Steps: [["01", "GRAZE", "Turtles and fish keep seagrass and algae in balance."], ["02", "SHELTER", "Healthy coral provides homes for countless species."], ["03", "NURSERY", "Reefs and seagrass shelter young marine life."]],
    lesson2Title: "Why long migrations matter",
    lesson2Body: "Sea turtles connect distant ecosystems. Their journeys highlight why international cooperation is needed to protect both nesting beaches and open-water routes.",
    lesson2List: [["NESTING", "Warm beaches provide safe incubation for eggs."], ["OCEAN ROUTES", "Migration corridors cross many national waters."], ["BYCATCH", "Turtle-safe fishing gear reduces accidental deaths."]],
    glossary: [["Seagrass meadow", "Underwater flowering plants that support marine life."], ["Bycatch", "Non-target animals accidentally caught in fishing gear."], ["Natal beach", "The beach where a sea turtle was born and returns to nest."]],
    facts: [["1,500 KM", "MIGRATION"], ["60+ YRS", "LIFESPAN"], ["100+", "EGGS PER NEST"]],
  },
];

// Featured specimens for the interactive lens
const featuredSpecimens = [
  { key: "Moon jelly", title: "Built to", em: "drift.", description: "No brain. No heart. Yet every pulse is precise. Rotate your perspective and discover a form refined over 500 million years.", image: jellyfish, code: "AA–01", depth: "200m", water: "95%", age: "500m yr", label: "Moon jelly" },
  { key: "Blue whale", title: "Built to", em: "endure.", description: "The largest animal ever known, moving through open ocean on a heart the size of a small car.", image: getAnimalImage("Blue whale"), code: "BW–02", depth: "500m", water: "90%", age: "30m yr", label: "Blue whale" },
  { key: "Whale shark", title: "Built to", em: "glide.", description: "A gentle giant of tropical seas, filtering plankton through a mouth wide enough to swallow a human.", image: getAnimalImage("Whale shark"), code: "WS–03", depth: "1,500m", water: "80%", age: "60m yr", label: "Whale shark" },
  { key: "Giant manta ray", title: "Built to", em: "soar.", description: "Wings in water, gliding across reefs with one of the largest brain-to-body ratios of any fish.", image: getAnimalImage("Giant manta ray"), code: "GM–04", depth: "1,000m", water: "90%", age: "25m yr", label: "Giant manta" },
  { key: "Humpback whale", title: "Built to", em: "sing.", description: "Long-distance travellers whose evolving songs can cross entire ocean basins.", image: getAnimalImage("Humpback whale"), code: "HW–05", depth: "200m", water: "85%", age: "45m yr", label: "Humpback whale" },
];

type FoodWebNode = { tier: string; title: string; body: string; chain: string[]; };

const foodWebNodes: FoodWebNode[] = [
  { tier: "01 · PRODUCERS", title: "Sunlight & Plankton", body: "Microscopic algae and plankton form the base of almost every marine food web.", chain: ["Phytoplankton", "Krill", "Humpback whale", "Orca"] },
  { tier: "02 · GRAZERS", title: "Herbivores & Filterers", body: "Species that turn plant matter and plankton into animal biomass.", chain: ["Seagrass", "Green sea turtle", "Tiger shark"] },
  { tier: "03 · PREDATORS", title: "Hunters & Ambushers", body: "Mid-level predators that control prey populations and move energy upward.", chain: ["Antelope", "Cheetah", "Lion"] },
  { tier: "04 · APEX", title: "Apex & Keystone", body: "Top predators whose presence shapes entire ecosystems and food webs.", chain: ["Deer", "Wolf", "Trophic cascade"] },
];

function ArrowIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>; }
function ShuffleIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 3h5v5" /><path d="M4 20 21 3" /><path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" /></svg>; }
function CompareIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18" /><path d="M5 8l-3 5h6z" /><path d="M19 8l-3 5h6z" /><path d="M2 13h6" /><path d="M16 13h6" /><path d="M5 18h4" /><path d="M15 18h4" /></svg>; }

function SafeImage({ src, alt, className, style }: { src?: string; alt: string; className?: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`img-fallback ${className || ""}`} style={{ ...style, display: "grid", placeItems: "center", background: "#101a14", color: "#8aa88e", fontFamily: '"DM Mono", monospace', fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase" }}>
        Specimen image pending
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} style={style} onError={() => setFailed(true)} loading="lazy" decoding="async" />;
}

function JellySculpture({ image, code }: { image: string; code: string }) {
  return (
    <div className="sculpture-wrap" aria-label="A dimensional specimen">
      <div className="model-shadow" />
      <div className="model-orbit model-orbit-wide"><span /></div>
      <div className="model-orbit model-orbit-tall"><span /></div>
      <div className="specimen-lens">
        <div className="lens-image" style={{ backgroundImage: `url(${image})` }} />
        <div className="lens-refraction" />
        <div className="lens-shine" />
        <div className="lens-grid"><span /><span /><span /></div>
        <div className="lens-label"><small>LIVE SPECIMEN</small><strong>{code}</strong></div>
      </div>
      <span className="model-node node-one" />
      <span className="model-node node-two" />
      <span className="model-node node-three" />
    </div>
  );
}

// Simple world silhouette path for the biome map
const WORLD_PATH = "M60,120 L100,90 L150,80 L200,95 L240,70 L300,85 L350,65 L420,80 L480,70 L540,95 L600,90 L660,110 L720,100 L760,130 L740,170 L700,190 L680,230 L650,260 L610,290 L560,310 L520,330 L480,350 L450,380 L420,400 L380,390 L350,360 L320,330 L280,310 L240,330 L200,320 L170,290 L150,260 L130,230 L110,200 L90,180 L70,160 L50,140 Z M800,80 L860,95 L900,120 L920,160 L900,210 L860,250 L820,270 L780,250 L760,210 L770,160 L780,120 Z M250,420 L290,410 L330,430 L320,480 L280,500 L240,480 Z M530,420 L580,410 L620,430 L600,470 L560,490 L520,470 Z M690,400 L740,390 L760,430 L720,460 L680,440 Z";
const WORLD_PATH_2 = "M280,120 L320,100 L360,105 L390,125 L410,150 L390,180 L350,190 L320,180 L290,160 Z M620,140 L660,130 L690,150 L700,180 L680,210 L650,220 L630,200 L610,170 Z M440,130 L470,120 L500,135 L510,160 L490,180 L460,175 L440,160 Z";

type ChatMessage = { role: "user" | "ai"; text: string; speciesIndex?: number };

export default function App() {
  const filmRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<{ context: AudioContext; gain: GainNode; oscillators: OscillatorNode[]; } | null>(null);

  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [habitat, setHabitat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [archivePage, setArchivePage] = useState(0);
  const [selectedSpecies, setSelectedSpecies] = useState<number | null>(null);
  const [openNote, setOpenNote] = useState<FieldNote | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(createQuiz);
  const [soundOn, setSoundOn] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareA, setCompareA] = useState(0);
  const [compareB, setCompareB] = useState(1);
  const [sliderPos, setSliderPos] = useState(50);

  // New state
  const [specimenIndex, setSpecimenIndex] = useState(0);
  const [activeBiome, setActiveBiome] = useState(biomeDots[0].id);
  const [activeFoodTier, setActiveFoodTier] = useState(0);
  const [fieldClock, setFieldClock] = useState("");

  // AI
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([
    { role: "ai", text: "Welcome to Wildform Intelligence. Ask me about any species, extinct animal, biome, or field note." },
  ]);
  const [aiLoading, setAiLoading] = useState(false);

  const speciesOfDayIndex = useMemo(() => {
    const dayNumber = Math.floor(Date.now() / 86_400_000);
    return (dayNumber * 7 + 13) % species.length;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(searchQuery.trim().toLowerCase()), 150);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => { setArchivePage(0); }, [debouncedQuery, habitat]);

  // Live clock based on active biome longitude
  useEffect(() => {
    const updateClock = () => {
      const biome = biomeDots.find((b) => b.id === activeBiome) || biomeDots[0];
      const utc = Date.now() + new Date().getTimezoneOffset() * 60000;
      const local = new Date(utc + (biome.lon / 15) * 3600000);
      const hh = String(local.getHours()).padStart(2, "0");
      const mm = String(local.getMinutes()).padStart(2, "0");
      const hour = local.getHours();
      const phase = hour < 5 ? "NIGHT" : hour < 8 ? "DAWN" : hour < 18 ? "DAY" : hour < 21 ? "DUSK" : "NIGHT";
      setFieldClock(`${biome.label.toUpperCase()} · ${hh}:${mm} LOCAL · ${phase}`);
    };
    updateClock();
    const interval = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(interval);
  }, [activeBiome]);

  const filteredSpecies = species.filter((animal) => {
    if (habitat !== "All" && animal.habitat !== habitat) return false;
    if (!debouncedQuery) return true;
    const haystack = `${animal.name} ${animal.scientific} ${animal.region} ${animal.status} ${animal.habitat}`.toLowerCase();
    return haystack.includes(debouncedQuery);
  });
  const archivePageCount = Math.max(1, Math.ceil(filteredSpecies.length / 12));
  const pagedSpecies = filteredSpecies.slice(archivePage * 12, archivePage * 12 + 12);

  useEffect(() => {
    let frame = 0;
    const updateFilm = () => {
      const section = filmRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;
      const nextProgress = Math.min(1, Math.max(0, -rect.top / distance));
      setProgress(nextProgress);
      const pageDistance = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--page-progress", String(Math.min(1, Math.max(0, window.scrollY / pageDistance))));
      document.documentElement.style.setProperty("--hero-parallax", `${Math.min(window.scrollY, window.innerHeight) * 0.07}px`);
      const video = videoRef.current;
      if (video?.duration && Number.isFinite(video.duration)) {
        const targetTime = nextProgress * Math.max(0, video.duration - 0.08);
        if (Math.abs(video.currentTime - targetTime) > 0.035) video.currentTime = targetTime;
      }
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateFilm); };
    updateFilm();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (selectedSpecies === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSpecies(null);
      if (event.key === "ArrowRight") setSelectedSpecies((current) => current === null ? null : (current + 1) % species.length);
      if (event.key === "ArrowLeft") setSelectedSpecies((current) => current === null ? null : (current - 1 + species.length) % species.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [selectedSpecies]);

  useEffect(() => {
    if (!openNote) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenNote(null); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", closeOnEscape); };
  }, [openNote]);

  useEffect(() => {
    if (!compareOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setCompareOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", closeOnEscape); };
  }, [compareOpen]);

  useEffect(() => () => { audioRef.current?.oscillators.forEach((oscillator) => oscillator.stop()); void audioRef.current?.context.close(); }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let pointerX = window.innerWidth / 2; let pointerY = window.innerHeight / 2; let ringX = pointerX; let ringY = pointerY; let frame = 0;
    const renderCursor = () => { ringX += (pointerX - ringX) * 0.16; ringY += (pointerY - ringY) * 0.16; if (cursorRingRef.current) cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`; frame = requestAnimationFrame(renderCursor); };
    const moveCursor = (event: PointerEvent) => { pointerX = event.clientX; pointerY = event.clientY; if (cursorDotRef.current) cursorDotRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`; cursorDotRef.current?.classList.add("visible"); cursorRingRef.current?.classList.add("visible"); };
    const setCursorState = (event: PointerEvent) => { const target = event.target as HTMLElement; cursorRingRef.current?.classList.toggle("is-active", Boolean(target.closest("button, [role='button']"))); cursorRingRef.current?.classList.toggle("is-image", Boolean(target.closest(".species-image, .journal-card, .story-hero"))); };
    const hideCursor = () => { cursorDotRef.current?.classList.remove("visible"); cursorRingRef.current?.classList.remove("visible"); };
    frame = requestAnimationFrame(renderCursor);
    window.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerover", setCursorState);
    document.documentElement.addEventListener("mouseleave", hideCursor);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", moveCursor); document.removeEventListener("pointerover", setCursorState); document.documentElement.removeEventListener("mouseleave", hideCursor); };
  }, []);

  const goTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const playTone = (frequency = 420) => { const audio = audioRef.current; if (!audio || !soundOn) return; const tone = audio.context.createOscillator(); const gain = audio.context.createGain(); tone.type = "sine"; tone.frequency.value = frequency; gain.gain.setValueAtTime(0, audio.context.currentTime); gain.gain.linearRampToValueAtTime(0.035, audio.context.currentTime + 0.015); gain.gain.exponentialRampToValueAtTime(0.001, audio.context.currentTime + 0.22); tone.connect(gain).connect(audio.context.destination); tone.start(); tone.stop(audio.context.currentTime + 0.24); };

  const toggleSound = () => {
    if (audioRef.current) { audioRef.current.gain.gain.linearRampToValueAtTime(0, audioRef.current.context.currentTime + 0.35); window.setTimeout(() => { audioRef.current?.oscillators.forEach((oscillator) => oscillator.stop()); void audioRef.current?.context.close(); audioRef.current = null; }, 400); setSoundOn(false); return; }
    const context = new AudioContext(); const gain = context.createGain(); const filter = context.createBiquadFilter(); gain.gain.value = 0.018; filter.type = "lowpass"; filter.frequency.value = 380; filter.Q.value = 1.4; gain.connect(filter).connect(context.destination);
    const oscillators = [73.42, 110, 146.83].map((frequency, index) => { const oscillator = context.createOscillator(); oscillator.type = index === 1 ? "sine" : "triangle"; oscillator.frequency.value = frequency; oscillator.detune.value = index * 4 - 4; oscillator.connect(gain); oscillator.start(); return oscillator; });
    audioRef.current = { context, gain, oscillators }; setSoundOn(true);
  };

  const openRandomSpecies = () => {
    let next = Math.floor(Math.random() * species.length);
    if (next === selectedSpecies && species.length > 1) next = (next + 1) % species.length;
    setSelectedSpecies(next);
    playTone(280 + Math.random() * 220);
  };

  const openCompare = () => {
    const a = Math.floor(Math.random() * species.length);
    let b = Math.floor(Math.random() * species.length);
    if (b === a) b = (b + 1) % species.length;
    setCompareA(a);
    setCompareB(b);
    setSliderPos(50);
    setCompareOpen(true);
    playTone(300);
  };

  const swapCompare = () => { setCompareA(compareB); setCompareB(compareA); playTone(520); };

  const speciesA = species[compareA];
  const speciesB = species[compareB];
  const detailsA = speciesDetails[speciesA.scientific] || { diet: "—", lifespan: "—", size: "—", activity: "—", fact: "—" };
  const detailsB = speciesDetails[speciesB.scientific] || { diet: "—", lifespan: "—", size: "—", activity: "—", fact: "—" };

  const specimen = featuredSpecimens[specimenIndex];
  const biome = biomeDots.find((b) => b.id === activeBiome) || biomeDots[0];
  const foodTier = foodWebNodes[activeFoodTier];

  const openSpeciesByName = (name: string) => {
    const idx = species.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
    if (idx !== -1) setSelectedSpecies(idx);
  };

  // ─── AI ask handler ─────────────────────────────────────
  const askAI = async (preset?: string) => {
    const q = (preset ?? aiInput).trim();
    if (!q || aiLoading) return;
    setAiMessages((m) => [...m, { role: "user", text: q }]);
    if (!preset) setAiInput("");
    setAiLoading(true);
    const lower = q.toLowerCase();

    if (/^(hi|hello|hey|yo|help|what can you do)\b/i.test(lower)) {
      setAiMessages((m) => [...m, {
        role: "ai",
        text: "Hello! I am Wildform Intelligence. I know all 100 living species, 16 extinct species, 12 biomes, food web chains, and Field Notes.\n\nTry:\n• Tell me about the snow leopard\n• Compare cheetah and leopard\n• Largest / smallest / fastest animal\n• Which animals are critically endangered?\n• Why did the thylacine go extinct?\n• Ocean / Land / Air / Wetlands species\n• Random animal"
      }]);
      setAiLoading(false);
      return;
    }

    if (lower.includes("random")) {
      const idx = Math.floor(Math.random() * species.length);
      const s = species[idx];
      const d = speciesDetails[s.scientific];
      setAiMessages((m) => [...m, {
        role: "ai", speciesIndex: idx,
        text: `${s.name} (${s.scientific})\nHabitat: ${s.habitat} · Range: ${s.region}\nStatus: ${s.status}\nDiet: ${d?.diet ?? "—"} · Lifespan: ${d?.lifespan ?? "—"} · Size: ${d?.size ?? "—"}\nFact: ${d?.fact ?? "—"}`
      }]);
      setAiLoading(false);
      return;
    }

    // Compare two species
    if (lower.includes("compare")) {
      const names = species.map((s) => s.name.toLowerCase()).filter((name) => lower.includes(name));
      if (names.length >= 2) {
        const a = species.find((s) => s.name.toLowerCase() === names[0])!;
        const b = species.find((s) => s.name.toLowerCase() === names[1])!;
        const da = speciesDetails[a.scientific];
        const db = speciesDetails[b.scientific];
        setAiMessages((m) => [...m, {
          role: "ai",
          text: `Comparison: ${a.name} vs ${b.name}\n\n${a.name} (${a.scientific})\n• Habitat: ${a.habitat} · ${a.region}\n• Status: ${a.status}\n• Diet: ${da?.diet ?? "—"}\n• Lifespan: ${da?.lifespan ?? "—"}\n• Size: ${da?.size ?? "—"}\n\n${b.name} (${b.scientific})\n• Habitat: ${b.habitat} · ${b.region}\n• Status: ${b.status}\n• Diet: ${db?.diet ?? "—"}\n• Lifespan: ${db?.lifespan ?? "—"}\n• Size: ${db?.size ?? "—"}\n\nTip: use "Compare two species" in the Species archive to see them side-by-side with the split slider.`
        }]);
        setAiLoading(false);
        return;
      }
      setAiMessages((m) => [...m, { role: "ai", text: "Name two species to compare, e.g. 'compare cheetah and lion' or 'compare blue whale and orca'." }]);
      setAiLoading(false);
      return;
    }

    // Superlatives
    if (lower.includes("largest") || lower.includes("biggest")) {
      setAiMessages((m) => [...m, {
        role: "ai", speciesIndex: species.findIndex((s) => s.name === "Blue whale"),
        text: "The largest animal in the archive—and the largest known to have ever lived—is the Blue whale (Balaenoptera musculus), reaching up to 30 metres. The largest fish is the Whale shark (Rhincodon typus), up to 14 m."
      }]);
      setAiLoading(false);
      return;
    }
    if (lower.includes("smallest")) {
      setAiMessages((m) => [...m, {
        role: "ai", speciesIndex: species.findIndex((s) => s.name === "Bee hummingbird"),
        text: "The smallest bird in the archive is the Bee hummingbird (Mellisuga helenae), only 5–6 cm long and lighter than a coin."
      }]);
      setAiLoading(false);
      return;
    }
    if (lower.includes("fastest")) {
      setAiMessages((m) => [...m, {
        role: "ai", speciesIndex: species.findIndex((s) => s.name === "Cheetah"),
        text: "The fastest land animal is the Cheetah (Acinonyx jubatus), reaching around 100 km/h in short bursts. In the air, the peregrine falcon is fastest in a dive (not in this archive)."
      }]);
      setAiLoading(false);
      return;
    }

    // Direct species match
    let matchedIndex = species.findIndex((s) => lower.includes(s.name.toLowerCase()) || lower.includes(s.scientific.toLowerCase()));
    if (matchedIndex === -1) {
      matchedIndex = species.findIndex((s) => s.name.toLowerCase().split(" ").some((w) => w.length > 3 && lower.includes(w)));
    }
    if (matchedIndex !== -1) {
      const s = species[matchedIndex];
      const d = speciesDetails[s.scientific];
      setAiMessages((m) => [...m, {
        role: "ai", speciesIndex: matchedIndex,
        text: `${s.name} (${s.scientific})\nHabitat: ${s.habitat} · Range: ${s.region}\nStatus: ${s.status}\nDiet: ${d?.diet ?? "—"} · Lifespan: ${d?.lifespan ?? "—"} · Size: ${d?.size ?? "—"}\nActivity: ${d?.activity ?? "—"}\nFact: ${d?.fact ?? "—"}\n\nClick "Open full field profile" below.`
      }]);
      setAiLoading(false);
      return;
    }

    // Extinct match
    const extinctMatch = extinctSpecies.find((e) => lower.includes(e.name.toLowerCase()) || lower.includes(e.scientific.toLowerCase()));
    if (extinctMatch) {
      setAiMessages((m) => [...m, {
        role: "ai",
        text: `${extinctMatch.name} (${extinctMatch.scientific})\nLast seen: ${extinctMatch.year} · Region: ${extinctMatch.region}\nCause of extinction: ${extinctMatch.cause}\nClosest living relative: ${extinctMatch.relative}`
      }]);
      setAiLoading(false);
      return;
    }

    // Biome match
    const biomeMatch = biomeDots.find((b) => lower.includes(b.label.toLowerCase()));
    if (biomeMatch) {
      setAiMessages((m) => [...m, {
        role: "ai",
        text: `${biomeMatch.label} (${biomeMatch.habitat})\n${biomeMatch.note}\nSpecies: ${biomeMatch.species.join(", ")}\n\nScroll to the Biome Map section and select this dot to explore.`
      }]);
      setAiLoading(false);
      return;
    }

    // Categories
    if (lower.includes("extinct") || lower.includes("memoriam")) {
      const list = extinctSpecies.map((e) => `• ${e.name} (${e.year})`).join("\n");
      setAiMessages((m) => [...m, { role: "ai", text: `In Memoriam lists ${extinctSpecies.length} extinct species:\n${list}` }]);
      setAiLoading(false);
      return;
    }
    if (lower.includes("endangered") || lower.includes("critically")) {
      const list = species.filter((s) => /endangered|critically/i.test(s.status)).slice(0, 14).map((s) => `• ${s.name} (${s.status})`).join("\n");
      setAiMessages((m) => [...m, { role: "ai", text: `Endangered / critically endangered species:\n${list}` }]);
      setAiLoading(false);
      return;
    }
    const habitats = ["ocean", "land", "air", "wetlands"] as const;
    const foundHabitat = habitats.find((h) => lower.includes(h));
    if (foundHabitat) {
      const cap = foundHabitat.charAt(0).toUpperCase() + foundHabitat.slice(1);
      const list = species.filter((s) => s.habitat === cap).slice(0, 14).map((s) => `• ${s.name}`).join("\n");
      setAiMessages((m) => [...m, { role: "ai", text: `${cap} species in the archive:\n${list}\n\nUse the ${cap} filter in the Species archive to see all of them.` }]);
      setAiLoading(false);
      return;
    }

    // Wikipedia fallback
    setAiMessages((m) => [...m, { role: "ai", text: "Searching field records..." }]);
    try {
      const wikiQuery = q.replace(/tell me about|what is|who is|information on|facts about/gi, "").trim();
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiQuery)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.extract) {
          setAiMessages((m) => [...m.slice(0, -1), {
            role: "ai",
            text: `${data.title}\n${data.extract}\n\n(Source: Wikipedia summary. This species is not yet in the 100-species archive.)`
          }]);
          setAiLoading(false);
          return;
        }
      }
      throw new Error("no wiki");
    } catch {
      setAiMessages((m) => [...m.slice(0, -1), {
        role: "ai",
        text: `I could not find "${q}" in the archive or Wikipedia. Try: "snow leopard", "compare cheetah and lion", "largest animal", "extinct species", "ocean animals", or "random animal".`
      }]);
    }
    setAiLoading(false);
  };

  // Split slider drag handler
  const onSliderMove = (clientX: number, rect: DOMRect) => {
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  };

  return (
    <main>
      <div className="cursor-dot" ref={cursorDotRef} />
      <div className="cursor-ring" ref={cursorRingRef}><span>VIEW</span></div>
      <div className="page-progress" />

      <nav className="nav-shell" aria-label="Main navigation">
        <button className="brand" onClick={() => goTo("home")} aria-label="Wildform home"><span className="brand-mark"><i /><i /><i /></span>WILDFORM</button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <button onClick={() => goTo("film")}>Field film</button>
          <button onClick={() => goTo("specimen")}>Specimen 01</button>
          <button onClick={() => goTo("biomes")}>Biomes</button>
          <button onClick={() => goTo("archive")}>Species</button>
          <button onClick={() => goTo("memoriam")}>Memoriam</button>
          <button onClick={() => goTo("quiz")}>Quiz</button>
        </div>
        <button className="random-species-btn" onClick={openRandomSpecies} aria-label="Open a random species" title="Surprise me"><ShuffleIcon /></button>
        <button className={`sound-toggle ${soundOn ? "is-on" : ""}`} onClick={toggleSound} aria-label={soundOn ? "Turn ambient sound off" : "Turn ambient sound on"}><span /><span /><span /><i>{soundOn ? "Sound on" : "Sound off"}</i></button>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button>
      </nav>

      {/* 6 — Live Field Clock */}
      {fieldClock && <div className="field-clock"><i />{fieldClock}</div>}

      <section className="hero" id="home">
        <div className="hero-image" style={{ backgroundImage: `url(${leopard})` }} role="img" aria-label="African leopard resting in low light" />
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow"><span>01</span> A digital natural history</p>
          <h1>The wild is<em>alive.</em></h1>
          <p className="intro">Get closer to the creatures that shape our living planet. An immersive study of instinct, movement, and form.</p>
          <p className="typewriter-line">OBSERVE · LEARN · PROTECT</p>
          <button className="round-link" onClick={() => goTo("film")}><span>Begin<br />the descent</span><ArrowIcon /></button>
        </div>
        <div className="hero-meta"><p>AMAZON BASIN</p><p>03° 28′ 12″ S</p></div>
        <div className="scroll-cue"><span />SCROLL TO EXPLORE</div>
      </section>

      <section className="species-marquee" aria-label="Featured species">
        <div>
          {[...species.slice(0, 14), ...species.slice(0, 14)].map((animal, index) => (
            <span key={`${animal.scientific}-${index}`}>{animal.name}<i>—</i></span>
          ))}
        </div>
      </section>

      <section className="film-section" id="film" ref={filmRef}>
        <div className="film-sticky">
          <video ref={videoRef} className={`film-video ${videoReady ? "is-ready" : ""}`} muted playsInline preload="auto" poster={jellyfish} onLoadedMetadata={() => { if (videoRef.current) videoRef.current.currentTime = 0.01; }} onCanPlay={() => setVideoReady(true)} onError={() => setVideoFailed(true)} style={{ transform: `scale(${1.04 + progress * 0.08})` }}>
            <source src="https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/samples/sea-turtle.mp4" type="video/mp4" />
          </video>
          <div className="water-caustics" />
          <div className="film-overlay" />
          <div className={`film-loader ${videoReady || videoFailed ? "is-hidden" : ""}`}><span /><p>LOADING FIELD FILM</p></div>
          <div className="film-chrome"><p><i /> SCROLL-DRIVEN FILM</p><p>CHAPTER 01 — PELAGIC</p></div>
          <div className="film-progress"><span style={{ transform: `scaleY(${progress})` }} /></div>
          <div className={`film-title ${progress > 0.38 ? "faded" : ""}`}><p>DESCEND BELOW THE SURFACE</p><h2>Where life<br />becomes light.</h2></div>
          <div className={`film-transition ${progress > 0.72 ? "visible" : ""}`}><p>NEXT SPECIMEN</p><strong>Aurelia aurita</strong><span>Moon jelly · Pelagic zone</span></div>
          <div className={`depth-gate ${progress > 0.86 ? "visible" : ""}`}><span /><span /><span /></div>
          <p className="film-counter">{String(Math.round(progress * 100)).padStart(2, "0")} / 100</p>
        </div>
      </section>

      {/* 2 — Interactive Specimen Selector */}
      <section className="specimen" id="specimen" onMouseMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - 0.5; const y = (event.clientY - rect.top) / rect.height - 0.5; event.currentTarget.style.setProperty("--look-x", `${x * 12}deg`); event.currentTarget.style.setProperty("--look-y", `${y * -10}deg`); event.currentTarget.style.setProperty("--glow-x", `${65 + x * 18}%`); event.currentTarget.style.setProperty("--glow-y", `${50 + y * 18}%`); }} onMouseLeave={(event) => { event.currentTarget.style.setProperty("--look-x", "0deg"); event.currentTarget.style.setProperty("--look-y", "0deg"); event.currentTarget.style.setProperty("--glow-x", "72%"); event.currentTarget.style.setProperty("--glow-y", "50%"); }}>
        <div className="specimen-noise" />
        <div className="specimen-copy">
          <p className="eyebrow"><span>02</span> Living sculpture</p>
          <h2>{specimen.title}<br /><em>{specimen.em}</em></h2>
          <p className="specimen-description">{specimen.description}</p>
          <div className="specimen-facts">
            <div><span>01</span><p>DEPTH</p><strong>{specimen.depth}</strong></div>
            <div><span>02</span><p>WATER</p><strong>{specimen.water}</strong></div>
            <div><span>03</span><p>AGE</p><strong>{specimen.age}</strong></div>
          </div>
          <div className="specimen-tabs" role="tablist" aria-label="Choose featured specimen">
            {featuredSpecimens.map((s, i) => (
              <button key={s.key} className={i === specimenIndex ? "active" : ""} onClick={() => { setSpecimenIndex(i); playTone(360 + i * 40); }}>{s.label}</button>
            ))}
          </div>
        </div>
        <JellySculpture image={specimen.image} code={specimen.code} />
        <div className="specimen-index"><span>PL–004</span><span>SCYPHOZOA</span><span>∞ DRIFT</span></div>
        <p className="drag-note">MOVE YOUR CURSOR<br />TO SHIFT PERSPECTIVE</p>
      </section>

      {/* 4 — Biome Map */}
      <section className="biome-section" id="biomes" aria-label="Interactive biome map">
        <div className="biome-head">
          <div>
            <p className="eyebrow"><span>04</span> Biosphere atlas</p>
            <h2>Every place has<br /><em>its own wild.</em></h2>
          </div>
          <p>Click a pulsing dot to jump between real regions of the planet and the species that live there.</p>
        </div>
        <div className="biome-layout">
          <div className="biome-map">
            <svg className="world-svg" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
              <path d={WORLD_PATH} fill="rgba(168,196,156,.12)" stroke="rgba(168,196,156,.28)" strokeWidth="1.2" />
              <path d={WORLD_PATH_2} fill="rgba(168,196,156,.1)" stroke="rgba(168,196,156,.22)" strokeWidth="1" />
            </svg>
            {biomeDots.map((dot) => {
              const p = projectToPercent(dot.lat, dot.lon);
              return (
                <button
                  key={dot.id}
                  className={`biome-dot ${dot.id === activeBiome ? "active" : ""}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  data-label={dot.label}
                  aria-label={`Explore ${dot.label}`}
                  onClick={() => { setActiveBiome(dot.id); playTone(420); }}
                />
              );
            })}
          </div>
          <div className="biome-panel">
            <small>{biome.habitat.toUpperCase()} · {biome.lat.toFixed(1)}°, {biome.lon.toFixed(1)}°</small>
            <h3>{biome.label}</h3>
            <p>{biome.note}</p>
            <div className="biome-species-list">
              {biome.species.map((name) => (
                <button key={name} onClick={() => openSpeciesByName(name)}>{name}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Food Web */}
      <section className="foodweb-section" id="foodweb" aria-label="Food web">
        <div className="foodweb-head">
          <p className="eyebrow"><span>05</span> Trophic map</p>
          <h2>Energy moves<br /><em>in circles.</em></h2>
          <p>Every ecosystem is a chain of transfer: sunlight becomes plankton, plankton becomes fish, fish becomes predator. Select a tier to trace a real chain.</p>
        </div>
        <div className="foodweb-grid">
          {foodWebNodes.map((node, i) => (
            <button key={node.tier} className={`foodweb-node ${i === activeFoodTier ? "active" : ""}`} onClick={() => { setActiveFoodTier(i); playTone(360 + i * 40); }}>
              <small>{node.tier}</small>
              <h3>{node.title}</h3>
              <p>{node.body}</p>
            </button>
          ))}
        </div>
        <div className="foodweb-chain">
          {foodTier.chain.map((step, i) => (
            <Fragment key={step}>
              <span>{step}</span>
              {i < foodTier.chain.length - 1 && <i>→</i>}
            </Fragment>
          ))}
        </div>
      </section>

      <section className="archive" id="archive">
        <div className="archive-intro">
          <div><p className="eyebrow"><span>06</span> Living archive</p><h2>One planet.<br /><em>Infinite forms.</em></h2></div>
          <div className="archive-controls">
            <p>Explore a growing field index of creatures from mountain peaks to the deepest open water.</p>
            <div className="species-search">
              <span className="search-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search by name, region, or status…" aria-label="Search species" autoComplete="off" />
              {searchQuery && (<button className="search-clear" onClick={() => setSearchQuery("")} aria-label="Clear search">×</button>)}
            </div>
            <div className="habitat-filter" aria-label="Filter species by habitat">
              {["All", "Land", "Ocean", "Air", "Wetlands"].map((item) => (
                <button className={habitat === item ? "active" : ""} key={item} onClick={() => { setHabitat(item); setArchivePage(0); }}>{item}</button>
              ))}
            </div>
            <button className="compare-open-btn" onClick={openCompare} aria-label="Compare two species side by side"><CompareIcon /><span>Compare two species</span></button>
          </div>
        </div>

        <button className="species-of-day" onClick={() => { setSelectedSpecies(speciesOfDayIndex); playTone(340); }} aria-label={`Open field profile for ${species[speciesOfDayIndex].name}, species of the day`}>
          <div className="species-of-day-image"><SafeImage src={species[speciesOfDayIndex].image} alt={`${species[speciesOfDayIndex].name} — ${species[speciesOfDayIndex].region}`} /></div>
          <div className="species-of-day-body">
            <p className="species-of-day-kicker"><span>SPECIES OF THE DAY</span><i>{String(speciesOfDayIndex + 1).padStart(2, "0")} / {String(species.length).padStart(2, "0")}</i></p>
            <h3>{species[speciesOfDayIndex].name}</h3>
            <p className="species-of-day-sci">{species[speciesOfDayIndex].scientific}</p>
            <p className="species-of-day-fact">{speciesDetails[species[speciesOfDayIndex].scientific]?.fact ?? "A rare specimen of the living world."}</p>
            <span className="species-of-day-cta">Open field profile<ArrowIcon /></span>
          </div>
        </button>

        <div className="species-grid">
          {pagedSpecies.length === 0 && (
            <div className="species-empty"><p>No species match "<strong>{searchQuery}</strong>".</p><button onClick={() => { setSearchQuery(""); setHabitat("All"); }}>Clear filters</button></div>
          )}
          {pagedSpecies.map((animal, index) => (
            <button className="species-card" key={animal.scientific} onClick={() => { setSelectedSpecies(species.indexOf(animal)); playTone(330 + index * 12); }} aria-label={`Open field profile for ${animal.name}`}>
              <div className="species-image">
                <SafeImage src={animal.image} alt={`${animal.name} — ${animal.region}`} />
                <span className="species-number">{String(archivePage * 12 + index + 1).padStart(2, "0")}</span>
                <span className="species-habitat">{animal.habitat}</span>
                <div className="species-scan" />
              </div>
              <div className="species-content">
                <div><p>{animal.scientific}</p><h3>{animal.name}</h3></div>
                <div className="species-meta"><span>{animal.region}</span><span><i />{animal.status}</span></div>
              </div>
            </button>
          ))}
        </div>

        <div className="archive-pagination">
          <button onClick={() => { setArchivePage((page) => Math.max(0, page - 1)); document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" }); }} disabled={archivePage === 0}>← Previous page</button>
          <div>
            {Array.from({ length: archivePageCount }, (_, index) => (
              <button key={index} className={archivePage === index ? "active" : ""} onClick={() => { setArchivePage(index); document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" }); }} aria-label={`Open archive page ${index + 1}`}>{String(index + 1).padStart(2, "0")}</button>
            ))}
          </div>
          <button onClick={() => { setArchivePage((page) => Math.min(archivePageCount - 1, page + 1)); document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" }); }} disabled={archivePage === archivePageCount - 1}>Next page →</button>
        </div>
        <div className="archive-footer"><p><span>{String(species.length).padStart(2, "0")}</span> SPECIES DOCUMENTED</p><p>VOLUME 01 · THE LIVING WORLD</p></div>
      </section>

      <section className="quiz-section" id="quiz">
        <div className="quiz-visual">
          <div className="quiz-image"><SafeImage src={species[33].image} alt={`${species[33].name} — ${species[33].region}`} /></div>
          <div className="quiz-image-overlay" />
          <p>FIELD TEST / 01</p><span>TEST YOUR INSTINCTS</span>
        </div>
        <div className="quiz-shell">
          <p className="eyebrow"><span>07</span> Field intelligence</p>
          {!quizComplete ? (
            <>
              <div className="quiz-progress"><span style={{ transform: `scaleX(${(quizStep + 1) / activeQuiz.length})` }} /></div>
              <p className="quiz-count">QUESTION {String(quizStep + 1).padStart(2, "0")} OF {String(activeQuiz.length).padStart(2, "0")}</p>
              <h2>{activeQuiz[quizStep].question}</h2>
              <div className="quiz-options">
                {activeQuiz[quizStep].options.map((option, index) => {
                  const isCorrect = index === activeQuiz[quizStep].answer;
                  const isSelected = quizChoice === index;
                  const revealed = quizChoice !== null;
                  return (
                    <button key={option} className={`${isSelected ? "selected" : ""} ${revealed && isCorrect ? "correct" : ""} ${revealed && isSelected && !isCorrect ? "wrong" : ""}`} onClick={() => { if (quizChoice !== null) return; setQuizChoice(index); playTone(isCorrect ? 620 : 220); if (isCorrect) setQuizScore((score) => score + 1); }}>
                      <span>{String.fromCharCode(65 + index)}</span>{option}
                    </button>
                  );
                })}
              </div>
              {quizChoice !== null && (
                <div className="quiz-reveal">
                  <p>{quizChoice === activeQuiz[quizStep].answer ? "Correct observation." : "Not quite — keep exploring."}</p>
                  <span>{activeQuiz[quizStep].fact}</span>
                  <button onClick={() => { if (quizStep === activeQuiz.length - 1) { setQuizComplete(true); } else { setQuizStep((step) => step + 1); setQuizChoice(null); } }}>{quizStep === activeQuiz.length - 1 ? "Reveal result" : "Next question"}<ArrowIcon /></button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <p>FIELD TEST COMPLETE</p>
              <strong>{quizScore}/{activeQuiz.length}</strong>
              <h2>{quizScore === activeQuiz.length ? "Wildlife expert." : quizScore >= 3 ? "Natural observer." : "Curious explorer."}</h2>
              <span>{quizScore >= 3 ? "Your instincts are sharp. Keep following the traces." : "The wild always has more to teach us. Return to the archive and look closer."}</span>
              <button onClick={() => { setQuizStep(0); setQuizChoice(null); setQuizScore(0); setQuizComplete(false); setActiveQuiz(createQuiz()); }}>Retake the field test</button>
            </div>
          )}
        </div>
      </section>

      {/* Memoriam + 8 Vertical Timeline */}
      <section className="memoriam" id="memoriam" aria-label="Extinction memorial">
        <div className="memoriam-intro">
          <p className="eyebrow"><span>08</span> In memoriam</p>
          <h2>The species<br />we will <em>never see again.</em></h2>
          <p className="memoriam-lede">Extinction is forever. These creatures were not lost to time — every one of them disappeared within the reach of human history. The dates below are the last known confirmed sighting of each species.</p>
        </div>
        <div className="memoriam-rail" role="list" aria-label="Extinct species timeline">
          {extinctSpecies.map((item, index) => (
            <article key={item.scientific} className="memoriam-card" role="listitem" style={{ animationDelay: `${index * 0.08}s` }}>
              <div className="memoriam-card-year"><span>LAST SEEN</span><strong>{item.year}</strong></div>
              <div className="memoriam-card-body">
                <h3>{item.name}</h3>
                <p className="memoriam-sci">{item.scientific}</p>
                <p className="memoriam-region">{item.region}</p>
                <div className="memoriam-divider" />
                <p className="memoriam-label">CAUSE OF EXTINCTION</p>
                <p className="memoriam-cause">{item.cause}</p>
                <p className="memoriam-label">CLOSEST LIVING RELATIVE</p>
                <p className="memoriam-relative">{item.relative}</p>
              </div>
            </article>
          ))}
          <div className="memoriam-endcap" aria-hidden="true"><span>·</span><p>{String(extinctSpecies.length).padStart(2, "0")} LOST · THIS IS A PARTIAL LIST</p></div>
        </div>

        {/* Vertical extinction timeline */}
        <div className="memoriam-timeline" aria-label="Extinction timeline by year">
          {[...extinctSpecies].sort((a, b) => Number(a.year) - Number(b.year)).map((item) => (
            <Fragment key={`tick-${item.scientific}`}>
              <div className="memoriam-tick">{item.year}</div>
              <div className="memoriam-tick-info"><strong>{item.name}</strong><span>{item.region} · {item.scientific}</span></div>
            </Fragment>
          ))}
        </div>

        <p className="memoriam-footer">Extinction rates today are estimated at <strong>100–1,000×</strong> the natural background rate.</p>
      </section>

      <section className="journal" id="journal">
        <p className="eyebrow"><span>09</span> Field notes</p>
        <div className="journal-heading"><h2>Every creature<br />holds a <em>story.</em></h2><p>Stories from the edge of the known world, told through science, cinema, and digital craft.</p></div>
        <div className="journal-list">
          {fieldNotes.map((note, index) => (
            <article key={note.id} className="journal-card" role="button" tabIndex={0} aria-label={`Read ${note.title} ${note.subtitle}`} onClick={() => { setOpenNote(note); playTone(390); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setOpenNote(note); }} style={{ animationDelay: `${index * 0.05}s` }}>
              <div><SafeImage src={note.image} alt={note.label} /></div>
              <p>{note.species.toUpperCase()} · {note.readTime.toUpperCase()}</p>
              <h3>{note.title} {note.subtitle}</h3>
              <button aria-label="Read story"><ArrowIcon /></button>
            </article>
          ))}
        </div>
      </section>

      <footer><p>WILDFORM / DIGITAL NATURAL HISTORY</p><p>MADE FOR THE CURIOUS</p></footer>

      {/* Species modal */}
      {selectedSpecies !== null && (
        <div className="species-modal" role="dialog" aria-modal="true" aria-label={`${species[selectedSpecies].name} field profile`} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedSpecies(null); }}>
          <div className="modal-panel">
            <button className="modal-close" onClick={() => setSelectedSpecies(null)} aria-label="Close field profile"><span /><span /></button>
            <div className="modal-image">
              <SafeImage src={species[selectedSpecies].image} alt={`${species[selectedSpecies].name} in ${species[selectedSpecies].region}`} />
              <span>{String(selectedSpecies + 1).padStart(2, "0")} / {species.length}</span><p>FIELD PROFILE</p>
            </div>
            <div className="modal-content">
              <p className="modal-kicker">{species[selectedSpecies].habitat} · {species[selectedSpecies].region}</p>
              <h2>{species[selectedSpecies].name}</h2>
              <p className="modal-scientific">{species[selectedSpecies].scientific}</p>
              <p className="modal-description">{habitatNotes[species[selectedSpecies].habitat]}{" "}{speciesDetails[species[selectedSpecies].scientific]?.fact ?? ""}</p>
              <div className="modal-data">
                <div><span>HABITAT</span><strong>{species[selectedSpecies].habitat}</strong></div>
                <div><span>RANGE</span><strong>{species[selectedSpecies].region}</strong></div>
                <div><span>STATUS</span><strong>{species[selectedSpecies].status}</strong></div>
                <div><span>DIET</span><strong>{speciesDetails[species[selectedSpecies].scientific]?.diet ?? "—"}</strong></div>
                <div><span>LIFESPAN</span><strong>{speciesDetails[species[selectedSpecies].scientific]?.lifespan ?? "—"}</strong></div>
                <div><span>SIZE</span><strong>{speciesDetails[species[selectedSpecies].scientific]?.size ?? "—"}</strong></div>
              </div>
              <div className="modal-observation"><span>OBSERVATION</span><p>Most active:{" "}<strong>{speciesDetails[species[selectedSpecies].scientific]?.activity ?? "—"}</strong></p></div>
              <div className="modal-learning">
                <div><span>ECOLOGICAL ROLE</span><p>{ecosystemRoles[species[selectedSpecies].habitat]}</p></div>
                <div><span>CONSERVATION CONTEXT</span><p>{conservationContext(species[selectedSpecies].status)}</p></div>
              </div>
              <div className="modal-nav">
                <button onClick={() => setSelectedSpecies((selectedSpecies - 1 + species.length) % species.length)}>← Previous</button>
                <button onClick={() => setSelectedSpecies((selectedSpecies + 1) % species.length)}>Next →</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story modal */}
      {openNote && (
        <div className="story-modal" role="dialog" aria-modal="true" aria-label={`${openNote.title} article`} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpenNote(null); }}>
          <article className="story-panel">
            <button className="story-close" onClick={() => setOpenNote(null)} aria-label="Close article"><span /><span /></button>
            <header className="story-hero">
              <SafeImage src={openNote.image} alt={openNote.label} />
              <div><p>{openNote.label}</p><h2>{openNote.title}<br /><em>{openNote.subtitle}</em></h2><span>Words from the field · {openNote.readTime}</span></div>
            </header>
            <div className="story-body">
              <aside><p>SPECIES</p><strong>{openNote.species}</strong><p>REGION</p><strong>{openNote.region}</strong><p>STATUS</p><strong>{openNote.status}</strong></aside>
              <div className="story-copy">
                <p className="story-lead">{openNote.lead}</p>
                <p>{openNote.paragraphs[0]}</p>
                <h3>Field observations</h3>
                <p>{openNote.paragraphs[1]}</p>
                <blockquote>“{openNote.quote}”</blockquote>
                <p>{openNote.paragraphs[2]}</p>
                <section className="learning-chapter">
                  <p>ECOSYSTEM LESSON 01</p><h3>{openNote.lesson1Title}</h3><p>{openNote.lesson1Body}</p>
                  <div className="learning-diagram">
                    {openNote.lesson1Steps.map(([num, title, body], idx) => (
                      <Fragment key={num}>
                        <div><span>{num}</span><strong>{title}</strong><p>{body}</p></div>
                        {idx < 2 && <i>→</i>}
                      </Fragment>
                    ))}
                  </div>
                </section>
                <section className="learning-chapter">
                  <p>ECOSYSTEM LESSON 02</p><h3>{openNote.lesson2Title}</h3><p>{openNote.lesson2Body}</p>
                  <ul>{openNote.lesson2List.map(([label, body]) => (<li key={label}><span>{label}</span> {body}</li>))}</ul>
                </section>
                <section className="field-glossary">
                  <p>FIELD GLOSSARY</p>
                  <div>{openNote.glossary.map(([title, body], i) => (<article key={title}><span>0{i + 1}</span><h4>{title}</h4><p>{body}</p></article>))}</div>
                </section>
                <div className="story-facts">{openNote.facts.map(([value, label]) => (<div key={label}><span>{value}</span><p>{label}</p></div>))}</div>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Compare modal with 5 Split Slider */}
      {compareOpen && (
        <div className="compare-modal" role="dialog" aria-modal="true" aria-label="Compare two species" onMouseDown={(event) => { if (event.target === event.currentTarget) setCompareOpen(false); }}>
          <div className="compare-panel">
            <button className="compare-close" onClick={() => setCompareOpen(false)} aria-label="Close comparison"><span /><span /></button>
            <header className="compare-header">
              <p className="compare-eyebrow">FIELD COMPARISON</p>
              <h2>Two creatures, <em>side by side.</em></h2>
            </header>

            <div
              className="compare-slider-wrap"
              onPointerMove={(e) => { if (e.buttons === 1) onSliderMove(e.clientX, e.currentTarget.getBoundingClientRect()); }}
              onPointerDown={(e) => onSliderMove(e.clientX, e.currentTarget.getBoundingClientRect())}
            >
              <div className="compare-slider-img"><SafeImage src={speciesB.image} alt={speciesB.name} /></div>
              <div className="compare-slider-overlay" style={{ width: `${sliderPos}%` }}>
                <div className="compare-slider-img" style={{ width: `${100 / (sliderPos / 100 || 1)}%` }}><SafeImage src={speciesA.image} alt={speciesA.name} /></div>
              </div>
              <div className="compare-slider-handle" style={{ left: `${sliderPos}%` }}>↔</div>
              <div className="compare-slider-labels">
                <span>{speciesA.name}</span>
                <span>{speciesB.name}</span>
              </div>
            </div>

            <div className="compare-grid">
              <div className="compare-column">
                <label className="compare-select-wrap"><span className="compare-select-label">SPECIMEN A</span>
                  <select className="compare-select" value={compareA} onChange={(event) => setCompareA(Number(event.target.value))} aria-label="Select first species">
                    {species.map((s, i) => <option key={s.scientific} value={i}>{s.name}</option>)}
                  </select>
                </label>
                <h3 className="compare-name">{speciesA.name}</h3>
                <p className="compare-sci">{speciesA.scientific}</p>
                <dl className="compare-data">
                  <div><dt>HABITAT</dt><dd>{speciesA.habitat}</dd></div>
                  <div><dt>RANGE</dt><dd>{speciesA.region}</dd></div>
                  <div><dt>STATUS</dt><dd>{speciesA.status}</dd></div>
                  <div><dt>DIET</dt><dd>{detailsA.diet}</dd></div>
                  <div><dt>LIFESPAN</dt><dd>{detailsA.lifespan}</dd></div>
                  <div><dt>SIZE</dt><dd>{detailsA.size}</dd></div>
                  <div><dt>ACTIVITY</dt><dd>{detailsA.activity}</dd></div>
                </dl>
              </div>
              <button className="compare-swap" onClick={swapCompare} aria-label="Swap species">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4 3 8l4 4" /><path d="M3 8h13a4 4 0 0 1 4 4v0" /><path d="m17 20 4-4-4-4" /><path d="M21 16H8a4 4 0 0 1-4-4v0" /></svg>
              </button>
              <div className="compare-column">
                <label className="compare-select-wrap"><span className="compare-select-label">SPECIMEN B</span>
                  <select className="compare-select" value={compareB} onChange={(event) => setCompareB(Number(event.target.value))} aria-label="Select second species">
                    {species.map((s, i) => <option key={s.scientific} value={i}>{s.name}</option>)}
                  </select>
                </label>
                <h3 className="compare-name">{speciesB.name}</h3>
                <p className="compare-sci">{speciesB.scientific}</p>
                <dl className="compare-data">
                  <div><dt>HABITAT</dt><dd>{speciesB.habitat}</dd></div>
                  <div><dt>RANGE</dt><dd>{speciesB.region}</dd></div>
                  <div><dt>STATUS</dt><dd>{speciesB.status}</dd></div>
                  <div><dt>DIET</dt><dd>{detailsB.diet}</dd></div>
                  <div><dt>LIFESPAN</dt><dd>{detailsB.lifespan}</dd></div>
                  <div><dt>SIZE</dt><dd>{detailsB.size}</dd></div>
                  <div><dt>ACTIVITY</dt><dd>{detailsB.activity}</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 10 AI button + drawer */}
      <button className="ai-toggle" onClick={() => setAiOpen((o) => !o)} aria-label="Open Wildform AI assistant">
        <span>{aiOpen ? "×" : "AI"}</span>
        <em>ASK WILDFORM</em>
      </button>

      {aiOpen && (
        <aside className="ai-drawer" aria-label="Wildform AI assistant">
          <header>
            <div><p>WILDFORM INTELLIGENCE</p><h3>Ask about any species</h3></div>
            <button onClick={() => setAiOpen(false)} aria-label="Close AI">×</button>
          </header>
          <div className="ai-prompts">
            {["Snow leopard", "Compare cheetah and lion", "Largest animal", "Random animal", "Extinct species", "Ocean species"].map((p) => (
              <button key={p} onClick={() => { void askAI(p); }}>{p}</button>
            ))}
          </div>
          <div className="ai-messages">
            {aiMessages.map((msg, i) => (
              <div key={i} className={`ai-msg ${msg.role}`}>
                <p style={{ whiteSpace: "pre-line" }}>{msg.text}</p>
                {msg.speciesIndex !== undefined && (
                  <button className="ai-open-species" onClick={() => { setSelectedSpecies(msg.speciesIndex!); setAiOpen(false); }}>Open full field profile →</button>
                )}
              </div>
            ))}
            {aiLoading && <div className="ai-msg ai"><p>Searching…</p></div>}
          </div>
          <form className="ai-form" onSubmit={(e) => { e.preventDefault(); void askAI(); }}>
            <input value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask about snow leopard, compare species…" />
            <button type="submit">→</button>
          </form>
        </aside>
      )}
    </main>
  );
}
