import { AppState, Recommendation } from '@/types';

// Mocked database of products based on bajkowewnetrza.pl
const products = [
  {
    id: 'p1',
    title: 'Pościel hotelowa w pasy adamaszek biała',
    description: 'Klasyczna, elegancka pościel hotelowa w białe pasy z adamaszku. Niezwykle trwała i komfortowa.',
    price: '189,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2026/01/6e0862339468ae653dc5b4cda24e8df6-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/posciel-hotelowa-w-pasy-adamaszek-biala-al/',
    tags: ['bawelna', 'paski-kratka', 'jasne', 'optymalnie', 'premium', 'dla-siebie', 'dla-gosci'],
  },
  {
    id: 'p2',
    title: 'Pościel hotelowa w pasy adamaszek capuccino',
    description: 'Elegancka pościel z adamaszku w ciepłym odcieniu capuccino. Gładka i przyjemna w dotyku.',
    price: '189,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2026/01/posciel-capuccino-adamaszek-600x600.png',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/posciel-hotelowa-w-pasy-adamaszek-capuccino-al/',
    tags: ['bawelna', 'paski-kratka', 'cieple', 'optymalnie', 'premium', 'dla-siebie', 'dla-gosci'],
  },
  {
    id: 'p3',
    title: 'Pościel bawełniana w czarno białe pasy',
    description: 'Nowoczesna pościel bawełniana w wyraziste, czarno-białe pasy. Idealna do minimalistycznych wnętrz.',
    price: '149,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2025/12/Gemini_Generated_Image_3edz5z3edz5z3edz-600x600.png',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/posciel-bawelniana-w-czarno-biale-pasy-al/',
    tags: ['bawelna', 'paski-kratka', 'wyraziste', 'optymalnie', 'ekonomiczny', 'dla-siebie', 'dla-dziecka'],
  },
  {
    id: 'p4',
    title: 'Komplet pościeli bawełnianej beż BW',
    description: 'Praktyczna i uniwersalna pościel bawełniana w stonowanym, beżowym kolorze.',
    price: '169,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2023/01/posciel-bezv2-2-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/komplet-poscieli-bawelnianej-bez-bw/',
    tags: ['bawelna', 'jednokolorowe', 'jasne', 'optymalnie', 'optymalny', 'dla-siebie', 'dla-gosci'],
  },
  {
    id: 'p5',
    title: 'Komplet pościeli bawełnianej butelkowa zieleń BW',
    description: 'Gładka bawełna w modnym odcieniu butelkowej zieleni. Minimalistyczna i elegancka.',
    price: '169,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2023/01/posciel-butelkowa-zielen-3-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/komplet-poscieli-bawelnianej-butelkowa-zielen-bw/',
    tags: ['bawelna', 'jednokolorowe', 'ciemne', 'optymalnie', 'optymalny', 'dla-siebie', 'na-prezent'],
  },
  {
    id: 'p6',
    title: 'Komplet pościeli bawełnianej Brudny róż z falbaną',
    description: 'Romantyczna pościel z falbaną w odcieniu brudnego różu. Wprowadza przytulność do sypialni.',
    price: '219,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2018/02/HTB1g2wNsQyWBuNjy0Fpq6yssXXaK-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/komplet-poscieli-brudny-roz-z-falbanami/',
    tags: ['bawelna', 'jednokolorowe', 'jasne', 'optymalnie', 'premium', 'dla-siebie', 'na-prezent'],
  },
  {
    id: 'p7',
    title: 'Komplet pościeli bawełnianej szara z falbaną',
    description: 'Wysokiej jakości bawełna z elegancką falbaną w uniwersalnym, szarym kolorze.',
    price: '219,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2020/06/Vienna-Grey-Duvet-Set-Zoom-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/komplet-poscieli-szara-falbana/',
    tags: ['bawelna', 'jednokolorowe', 'chlodne', 'optymalnie', 'premium', 'dla-siebie', 'dla-gosci'],
  },
  {
    id: 'p8',
    title: 'Komplet pościeli bawełnianej karmel BW',
    description: 'Ciepła i przytulna bawełna w odcieniu karmelowym. Idealna na jesienne i zimowe noce.',
    price: '169,00 zł',
    imageUrl: 'https://www.bajkowewnetrza.pl/wp-content/uploads/2023/01/posciel-karmel-600x600.jpg',
    productUrl: 'https://www.bajkowewnetrza.pl/sklep/komplet-poscieli-bawelnianej-karmel-bw/',
    tags: ['bawelna', 'jednokolorowe', 'cieple', 'optymalnie', 'optymalny', 'dla-siebie', 'dla-gosci'],
  }
];

export function generateRecommendations(answers: AppState['answers']): Recommendation[] {
  const scoredProducts = products.map(product => {
    let score = 0;
    let maxScore = 0;
    const matchReasons: string[] = [];

    // Check material
    const materials = answers['material'] as string[] || [];
    if (materials.length > 0) {
      maxScore += 2;
      if (materials.some(m => product.tags.includes(m))) {
        score += 2;
        matchReasons.push('Wybrany materiał');
      }
    }

    // Check pattern
    const patterns = answers['pattern'] as string[] || [];
    if (patterns.length > 0) {
      maxScore += 2;
      if (patterns.some(p => product.tags.includes(p))) {
        score += 2;
        matchReasons.push('Ulubiony wzór');
      }
    }

    // Check color
    const colors = answers['color'] as string[] || [];
    if (colors.length > 0) {
      maxScore += 2;
      if (colors.some(c => product.tags.includes(c))) {
        score += 2;
        matchReasons.push('Dopasowana kolorystyka');
      }
    }

    // Check temperature
    const temp = answers['temperature'] as string;
    if (temp) {
      maxScore += 3; // High weight for comfort
      if (product.tags.includes(temp)) {
        score += 3;
        matchReasons.push('Idealne dla Twojego odczuwania temperatury');
      }
    }

    // Check budget
    const budget = answers['budget'] as string;
    if (budget) {
      maxScore += 2;
      if (product.tags.includes(budget)) {
        score += 2;
        matchReasons.push('Mieści się w budżecie');
      }
    }

    // Check for whom
    const forWhom = answers['for_whom'] as string;
    if (forWhom) {
      maxScore += 1;
      if (product.tags.includes(forWhom)) {
        score += 1;
        matchReasons.push('Odpowiednie przeznaczenie');
      }
    }

    // Calculate percentage
    const matchScore = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    // Generate 'why' string
    let why = '';
    if (matchReasons.length > 0) {
      why = `Ten produkt pasuje do Ciebie, ponieważ: ${matchReasons.join(', ')}.`;
    } else {
      why = 'Ten produkt może być interesującą alternatywą.';
    }

    // Add size to title dynamically based on answer
    const size = answers['size'] as string || '160x200';
    const titleWithSize = `${product.title} (${size} cm)`;

    return {
      ...product,
      title: titleWithSize,
      matchScore,
      why
    };
  });

  // Sort by score descending
  scoredProducts.sort((a, b) => b.matchScore - a.matchScore);

  // Return top 5
  return scoredProducts.slice(0, 5);
}
