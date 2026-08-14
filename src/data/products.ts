export interface Product {
  id: string;
  name: string;
  category: "Pulses" | "Spices";
  image: string;
  shortDesc: string;
  description: string;
  origin: string;
  grade: string;
  packaging: string;
}

export const products: Product[] = [
  // PULSES
  {
    id: "toor-dal",
    name: "Toor Dal",
    category: "Pulses",
    image: "https://familyemart.com/wp-content/uploads/2024/08/toor-dal-dry.png",
    shortDesc: "Premium quality split pigeon peas, a staple of Indian agriculture, sourced from fertile regions.",
    description: "Our Toor Dal (split pigeon peas) is processed from selected grains under strict hygienic conditions. It is rich in protein, dietary fiber, and essential minerals, making it a highly demanded pulse in international markets.",
    origin: "Karnataka / Maharashtra, India",
    grade: "Premium Grade A (Machine Cleaned / Sortex)",
    packaging: "25kg / 50kg PP Bags or Custom Packaging"
  },
  {
    id: "chana-dal",
    name: "Chana Dal",
    category: "Pulses",
    image: "https://cpimg.tistatic.com/09754713/b/4/Chana-Dal..jpg",
    shortDesc: "High-protein split chickpeas, processed to preserve their natural flavor and nutritional value.",
    description: "Sourced from the best farms in Central India, our Chana Dal (split chickpeas) undergoes a meticulous cleaning and sorting process. It is highly valued for its sweet, nutty flavor, high protein content, and low glycemic index.",
    origin: "Madhya Pradesh, India",
    grade: "Bold Grade A (Sortex Cleaned)",
    packaging: "25kg / 50kg PP Bags or Jute Bags"
  },
  {
    id: "moong-dal",
    name: "Moong Dal",
    category: "Pulses",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/8/QO/NZ/BE/56281922/moong-dal-2-2-500x500.jpg",
    shortDesc: "Nutritious and easily digestible split green gram, processed under strict quality controls.",
    description: "Our Moong Dal (split yellow/green gram) is globally recognized for its easy digestibility and rich nutritional profile. Sourced directly from trusted farming partners, it is cleaned and packed using automated machinery to ensure purity.",
    origin: "Rajasthan / Gujarat, India",
    grade: "Premium Grade A (Machine Cleaned / Sortex 99.9% Purity)",
    packaging: "25kg / 50kg PP Bags or Vacuum Pack"
  },
  {
    id: "urad-dal",
    name: "Urad Dal",
    category: "Pulses",
    image: "https://5.imimg.com/data5/SELLER/Default/2024/2/383781052/CS/IQ/CG/60065930/urad-gota-500x500.jpeg",
    shortDesc: "Premium quality split or whole black gram, widely exported for culinary applications.",
    description: "Our Urad Dal (split or whole black gram) is sourced from dedicated farming tracts in Andhra Pradesh and Uttar Pradesh. It undergoes automated destoning, dry-cleaning, and Sortex sorting to match standard import parameters.",
    origin: "Andhra Pradesh / Uttar Pradesh, India",
    grade: "Sortex Cleaned Grade A",
    packaging: "25kg / 50kg PP Bags"
  },
  {
    id: "masoor-dal",
    name: "Masoor Dal",
    category: "Pulses",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkUYho84VZBbQyLfvavf9PrhVHLXQx6reGmmOgXtQCQETUjU9rSJUavA0&s=10",
    shortDesc: "Export-grade split red lentils, machine cleaned and processed for high purity.",
    description: "Sourced from the fertile agricultural fields of Madhya Pradesh, our Masoor Dal (split red lentils) is packed with plant-based protein and iron. Carefully processed to retain natural color, taste, and high nutritional yield.",
    origin: "Madhya Pradesh, India",
    grade: "Bold Orange Grade A (Sortex Cleaned)",
    packaging: "25kg / 50kg Double Layer PP Bags"
  },
  {
    id: "rajma",
    name: "Rajma (Red Kidney Beans)",
    category: "Pulses",
    image: "https://5.imimg.com/data5/SELLER/Default/2023/4/303322765/AC/NY/BA/86539219/red-kidney-beans-red-rajma-1527144535-3897349.jpeg",
    shortDesc: "Premium, bold red kidney beans selected for uniform size, rich color, and taste.",
    description: "Rajma (Red Kidney Beans) exported by Empire Group is sourced from clean farming belts. We ensure each batch has uniform size, rich deep-red color, and is free from moisture or foreign matter, offering superior taste after cooking.",
    origin: "Northern India",
    grade: "Premium Bold Grade (Sortex Cleaned)",
    packaging: "25kg / 50kg PP Bags or Jute Bags"
  },
  {
    id: "kabuli-chana",
    name: "Kabuli Chana",
    category: "Pulses",
    image: "https://img.magnific.com/free-photo/chick-pea-wooden-bowl-wooden-surface-close-up_2829-8223.jpg?semt=ais_test_b&w=740&q=80",
    shortDesc: "Large bold white chickpeas, graded for uniform size and low moisture.",
    description: "Our Kabuli Chana (white chickpeas) is selected from bulk harvests in Maharashtra. We offer size selections ranging from 42-44 count/oz to 58-60 count/oz, sorted to ensure zero discoloration and minimal foreign matter.",
    origin: "Maharashtra / Madhya Pradesh, India",
    grade: "Bold Size 42-44 Count / 58-60 Count (Export Quality)",
    packaging: "25kg / 50kg Jute Bags or PP Bags"
  },

  // SPICES
  {
    id: "turmeric",
    name: "Turmeric (Haldi)",
    category: "Spices",
    image: "https://images.pexels.com/photos/6220709/pexels-photo-6220709.jpeg?cs=srgb&dl=pexels-karlsolano-6220709.jpg&fm=jpg",
    shortDesc: "High curcumin content turmeric finger and powder, celebrated for its vibrant color and health benefits.",
    description: "Empire Group offers premium Indian Turmeric, known globally for its high curcumin content (averaging 3% to 5%+), rich golden-yellow color, and medicinal qualities. We supply both whole turmeric fingers and finely ground turmeric powder.",
    origin: "Nizamabad (Telangana) / Sangli (Maharashtra), India",
    grade: "Export Quality (Curcumin > 3.5%, Low Moisture)",
    packaging: "25kg Double Layer PP Bags / Kraft Paper Bags"
  },
  {
    id: "red-chilli",
    name: "Red Chilli",
    category: "Spices",
    image: "https://media.istockphoto.com/id/1308870896/photo/chili-peppers.webp?a=1&b=1&s=612x612&w=0&k=20&c=aW9fymmTe9ab1ktgTsP7sdqTrP7FiC3OC9vB9l5swWQ=",
    shortDesc: "Premium Guntur red chilli and fine chilli powder, sorted for bright color and strong heat.",
    description: "Sourced directly from the chilli trading belts of Andhra Pradesh, our Red Chilli (available whole, stemless, or ground) offers excellent pungency and natural red coloring value (ASTA levels). De-stoned and cleaned before packaging.",
    origin: "Guntur (Andhra Pradesh), India",
    grade: "Export Grade A (Whole Stemless / Powder)",
    packaging: "25kg PP Bags / Jute Bags / Custom Box Pack"
  },
  {
    id: "coriander",
    name: "Coriander",
    category: "Spices",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQwoBWQoVl9pIQvlvCx59nFKhFpNeeDrQInzfWc43MlQ&s=10",
    shortDesc: "Aromatic coriander seeds and powder, dried under clean sunlight for rich oil content.",
    description: "Our Coriander (Dhania) whole seeds are sourced from Rajasthan and Madhya Pradesh. Sorted to ensure high purity, light green color, and high volatile oil content, preserving its characteristic sweet and warm citrus flavor.",
    origin: "Rajasthan / Madhya Pradesh, India",
    grade: "Premium Green Whole Seeds / Graded Powder",
    packaging: "20kg / 25kg PP Bags or Multi-wall Paper Bags"
  },
  {
    id: "cumin",
    name: "Cumin (Jeera)",
    category: "Spices",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDcGysYLSN3Bloo6-zh53pd1OED8x68GosVz6grP7c1A&s=10",
    shortDesc: "Aromatic and pure cumin seeds, dry-cleaned and sorted for maximum oil content and aroma.",
    description: "Our Cumin (Jeera) seeds are sourced from dry, warm regions of Western India, offering rich volatile oil content (minimum 1.5% to 2.5%) and an intense aroma. Sifted, dry-cleaned, and Sortex-passed to ensure 99.5% to 99.9% purity.",
    origin: "Gujarat / Rajasthan, India",
    grade: "Singapore Quality (99.5% Purity) / Europe Quality (99.9% Purity)",
    packaging: "25kg Jute Bags / Multi-wall Paper Bags"
  },
  {
    id: "black-pepper",
    name: "Black Pepper",
    category: "Spices",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrg6Uj5vJFQENlpLDrnf6TAe7bVVZKHXe-SQ9S7fHtvQ&s=10",
    shortDesc: "Premium bold black pepper berries, hot and aromatic, sourced from Malabar.",
    description: "Sourced from the coastal Malabar region of Kerala, our Black Pepper is dried under sun rays and Sortex cleaned to guarantee uniform dark berries. Graded by size (e.g. 5mm Garbled/Ungarbled), offering a sharp pungent aroma and deep flavor.",
    origin: "Malabar (Kerala), India",
    grade: "Garbled Bold Grade (5mm / 5.5mm size selection)",
    packaging: "25kg / 50kg Double Layer PP Bags"
  }
];
