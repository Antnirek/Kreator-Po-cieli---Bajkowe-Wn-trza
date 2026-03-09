import React from 'react';
import { BedDouble, BedSingle, Ruler, Snowflake, TreePine, Gift, Home, User, Baby, Thermometer, ThermometerSun, ThermometerSnowflake, Palette, Coins, Gem, Wallet, Sparkles, Star, Circle, Grid, Flower2, Shapes, AlignJustify } from 'lucide-react';
import { Question } from '@/types';

export const questions: Question[] = [
  {
    id: 'size',
    title: 'Jaki rozmiar pościeli Cię interesuje?',
    subtitle: 'Wybierz wymiar pasujący do Twojej kołdry.',
    type: 'single',
    tooltip: 'Rozmiar pościeli powinien odpowiadać rozmiarowi Twojej kołdry, nie materaca.',
    options: [
      { id: '140x200', label: '140x200 cm', description: 'Pojedyncze łóżko', icon: <BedSingle className="w-6 h-6" /> },
      { id: '160x200', label: '160x200 cm', description: 'Standardowe podwójne', icon: <BedDouble className="w-6 h-6" /> },
      { id: '180x200', label: '180x200 cm', description: 'Duże podwójne', icon: <BedDouble className="w-6 h-6" /> },
      { id: '200x220', label: '200x220 cm', description: 'Bardzo duże', icon: <Ruler className="w-6 h-6" /> },
      { id: '220x240', label: '220x240 cm', description: 'King size', icon: <Ruler className="w-6 h-6" /> },
    ],
  },
  {
    id: 'material',
    title: 'Który materiał preferujesz?',
    subtitle: 'Możesz wybrać więcej niż jedną opcję.',
    type: 'multi',
    tooltip: 'Wybór materiału wpływa na komfort snu i łatwość pielęgnacji.',
    options: [
      { id: 'bawelna', label: 'Bawełna płaska', description: 'Klasyczna, oddychająca, uniwersalna', icon: <Circle className="w-6 h-6" /> },
      { id: 'flanela', label: 'Flanela', description: 'Ciepła, miękka, idealna na chłodne noce', icon: <ThermometerSnowflake className="w-6 h-6" /> },
      { id: 'satyna', label: 'Satyna bawełniana', description: 'Elegancka, gładka, delikatny połysk', icon: <Sparkles className="w-6 h-6" /> },
      { id: 'kora', label: 'Kora', description: 'Praktyczna, nie wymaga prasowania', icon: <Grid className="w-6 h-6" /> },
    ],
  },
  {
    id: 'pattern',
    title: 'Jakie wzory pościeli lubisz najbardziej?',
    subtitle: 'Możesz wybrać więcej niż jedną opcję.',
    type: 'multi',
    tooltip: 'Wzór pościeli nadaje charakter całej sypialni.',
    options: [
      { id: 'kwiatowe', label: 'Kwiatowe i botaniczne', description: 'Naturalne i romantyczne', icon: <Flower2 className="w-6 h-6" /> },
      { id: 'geometryczne', label: 'Geometryczne', description: 'Nowoczesne i uporządkowane', icon: <Shapes className="w-6 h-6" /> },
      { id: 'paski-kratka', label: 'Paski i kratka', description: 'Klasyczne i ponadczasowe', icon: <AlignJustify className="w-6 h-6" /> },
      { id: 'jednokolorowe', label: 'Jednokolorowe', description: 'Minimalistyczne i eleganckie', icon: <Circle className="w-6 h-6" /> },
      { id: 'abstrakcyjne', label: 'Abstrakcyjne', description: 'Artystyczne i wyraziste', icon: <Star className="w-6 h-6" /> },
    ],
  },
  {
    id: 'color',
    title: 'Jaka kolorystyka najlepiej pasuje do Twojej sypialni?',
    subtitle: 'Możesz wybrać więcej niż jedną opcję.',
    type: 'multi',
    tooltip: 'Dobierz kolory, które będą współgrać z wystrojem Twojego wnętrza.',
    options: [
      { id: 'jasne', label: 'Jasne i pastelowe', description: 'Biel, beż, pudrowy róż', icon: <Palette className="w-6 h-6 text-rose-200" /> },
      { id: 'ciemne', label: 'Ciemne i eleganckie', description: 'Granat, butelkowa zieleń, czerń', icon: <Palette className="w-6 h-6 text-slate-800" /> },
      { id: 'cieple', label: 'Ciepłe barwy', description: 'Ziemia, terakota, musztarda', icon: <Palette className="w-6 h-6 text-orange-500" /> },
      { id: 'chlodne', label: 'Chłodne barwy', description: 'Szarość, błękit, srebro', icon: <Palette className="w-6 h-6 text-blue-300" /> },
      { id: 'wyraziste', label: 'Wyraziste i kontrastowe', description: 'Wielokolorowe', icon: <Palette className="w-6 h-6 text-purple-500" /> },
    ],
  },
  {
    id: 'for_whom',
    title: 'Dla kogo szukasz pościeli?',
    subtitle: 'Pomoże nam to dobrać odpowiedni styl i jakość.',
    type: 'single',
    tooltip: 'Pościel na prezent często ma bardziej uniwersalne wzory i eleganckie opakowanie.',
    options: [
      { id: 'dla-siebie', label: 'Do własnej sypialni', description: 'Szukam czegoś dla siebie', icon: <User className="w-6 h-6" /> },
      { id: 'dla-gosci', label: 'Do pokoju gościnnego', description: 'Aby ugościć bliskich', icon: <Home className="w-6 h-6" /> },
      { id: 'na-prezent', label: 'Na prezent', description: 'Szukam czegoś wyjątkowego', icon: <Gift className="w-6 h-6" /> },
      { id: 'dla-dziecka', label: 'Dla dziecka', description: 'Radosne i kolorowe wzory', icon: <Baby className="w-6 h-6" /> },
    ],
  },
  {
    id: 'temperature',
    title: 'Jak odczuwasz temperaturę w nocy?',
    subtitle: 'Wybierz jedną opcję, abyśmy dobrali odpowiedni materiał.',
    type: 'single',
    tooltip: 'To kluczowe dla komfortu snu. Zmarzluchom polecamy flanelę, a osobom, którym jest gorąco - satynę.',
    options: [
      { id: 'zimno', label: 'Zawsze mi zimno', description: 'Potrzebuję ciepłego otulenia', icon: <ThermometerSnowflake className="w-6 h-6" /> },
      { id: 'optymalnie', label: 'Optymalnie', description: 'Szukam standardowej grubości', icon: <Thermometer className="w-6 h-6" /> },
      { id: 'goraco', label: 'Często mi gorąco', description: 'Potrzebuję przewiewności', icon: <ThermometerSun className="w-6 h-6" /> },
    ],
  },
  {
    id: 'budget',
    title: 'Jaki jest Twój budżet?',
    subtitle: 'Wybierz przedział cenowy.',
    type: 'single',
    tooltip: 'Pomoże nam to zaproponować produkty w odpowiedniej cenie.',
    options: [
      { id: 'ekonomiczny', label: 'Ekonomiczny', description: 'Do 150 zł', icon: <Wallet className="w-6 h-6" /> },
      { id: 'optymalny', label: 'Optymalny', description: '150 - 250 zł', icon: <Coins className="w-6 h-6" /> },
      { id: 'premium', label: 'Premium', description: 'Powyżej 250 zł', icon: <Gem className="w-6 h-6" /> },
    ],
  }
];
