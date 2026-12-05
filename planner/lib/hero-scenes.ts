import type { Mode } from './planner';

export interface SceneModeDetail {
  arrivalTime: string;
  fareSummary: string;
  badge: string;
  eligible: boolean;
}

export interface HeroScene {
  id: 'delhi' | 'jaipur' | 'mumbai' | 'agra' | 'kolkata' | 'hyderabad' | 'bengaluru' | 'varanasi';
  city: string;
  landmark: string;
  distanceKm: string;
  src: string;
  alt: string;
  origin: string;
  originTime: string;
  destination: string;
  caption: string;
  credit: string;
  modes: Record<Mode, SceneModeDetail>;
}

export const HERO_SCENES: readonly HeroScene[] = [
  {
    id: 'delhi',
    city: 'New Delhi',
    landmark: 'India Gate',
    distanceKm: '7.5 km',
    src: '/images/delhi.jpg',
    alt: 'Misty golden dawn light behind India Gate in New Delhi with heritage streetlamps',
    origin: 'NDLS · Ajmeri Gate',
    originTime: '09:05',
    destination: 'Habitat Centre · Gate 3',
    caption: 'India Gate, New Delhi — sample corridor',
    credit: 'Photo: Sachin Ghai (CC BY-SA 4.0)',
    modes: {
      auto: { arrivalTime: '09:38', fareSummary: '₹150 · 33 min', badge: 'Auto · Demo', eligible: true },
      cab: { arrivalTime: '09:33', fareSummary: '₹240 · 28 min', badge: 'Cab · Demo', eligible: true },
      bike: { arrivalTime: '09:28', fareSummary: '₹95 · 23 min', badge: 'Bike · Demo', eligible: true },
      rail: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
    },
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    landmark: 'Hawa Mahal',
    distanceKm: '275 km',
    src: '/images/jaipur.jpg',
    alt: 'Early morning sunlight across Hawa Mahal and cobblestone bazaar street in Jaipur',
    origin: 'Noida Sector 62',
    originTime: '09:00',
    destination: 'C-Scheme, Jaipur',
    caption: 'Hawa Mahal, Jaipur — intercity corridor',
    credit: 'Editorial dawn study · Clarion',
    modes: {
      auto: { arrivalTime: '—', fareSummary: '₹285 feeder', badge: 'NDLS first-mile only', eligible: false },
      cab: { arrivalTime: '13:40', fareSummary: '₹4,970 · 4h 40m', badge: 'Cab · Demo (2 pax)', eligible: true },
      bike: { arrivalTime: '—', fareSummary: '₹149 feeder', badge: 'NDLS first-mile only', eligible: false },
      rail: { arrivalTime: '15:24', fareSummary: '₹2,491.30 · 6h 24m', badge: 'Train · Demo (2 pax)', eligible: true },
      flight: { arrivalTime: '13:32', fareSummary: '₹8,210 · 4h 32m', badge: 'Flight · Demo (2 pax)', eligible: true },
    },
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    landmark: 'Gateway of India',
    distanceKm: '12.5 km',
    src: '/images/mumbai.jpg',
    alt: 'Golden morning mist over the Gateway of India promenade and harbour ferries in Mumbai',
    origin: 'Dadar Western · Gate 2',
    originTime: '07:10',
    destination: 'Gateway of India · Apollo Bunder',
    caption: 'Gateway of India, Mumbai — harbour corridor',
    credit: 'Editorial dawn study · Clarion',
    modes: {
      auto: { arrivalTime: '—', fareSummary: 'No autos in SoBo', badge: 'Restricted south of Sion', eligible: false },
      cab: { arrivalTime: '07:48', fareSummary: 'Est. ₹290 · 38 min', badge: 'Cab · Guide', eligible: true },
      bike: { arrivalTime: '07:38', fareSummary: 'Est. ₹140 · 28 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '07:46', fareSummary: 'Est. ₹70 · 36 min', badge: 'Suburban + cab · Guide', eligible: true },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Local SoBo corridor', eligible: false },
    },
  },
  {
    id: 'agra',
    city: 'Agra',
    landmark: 'Taj East Bank',
    distanceKm: '8.5 km',
    src: '/images/agra.jpg',
    alt: 'Taj Mahal domes rising above dense golden Yamuna river mist at dawn in Agra',
    origin: 'Agra Cantt · Platform 1',
    originTime: '06:25',
    destination: 'Shilpgram · Taj East Gate',
    caption: 'Taj Mahal at Dawn, Agra — Yamuna corridor',
    credit: 'Photo: Sachin Ghai (CC BY-SA 4.0)',
    modes: {
      auto: { arrivalTime: '06:49', fareSummary: 'Est. ₹130 · 24 min', badge: 'Auto · Guide', eligible: true },
      cab: { arrivalTime: '06:45', fareSummary: 'Est. ₹210 · 20 min', badge: 'Cab · Guide', eligible: true },
      bike: { arrivalTime: '06:42', fareSummary: 'Est. ₹80 · 17 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
    },
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    landmark: 'Howrah Bridge',
    distanceKm: '5.5 km',
    src: '/images/kolkata.jpg',
    alt: 'Howrah Bridge steel cantilever trusses emerging through warm river fog over the Hooghly',
    origin: 'Howrah Junction · Bay 3',
    originTime: '08:05',
    destination: 'Park Street Crossing',
    caption: 'Howrah Bridge, Kolkata — Hooghly corridor',
    credit: 'Photo: Dey.sandip (CC BY-SA 3.0)',
    modes: {
      auto: { arrivalTime: '08:36', fareSummary: 'Est. ₹85 · 31 min', badge: 'Auto · Guide', eligible: true },
      cab: { arrivalTime: '08:33', fareSummary: 'Est. ₹170 · 28 min', badge: 'Cab · Guide', eligible: true },
      bike: { arrivalTime: '08:26', fareSummary: 'Est. ₹65 · 21 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '08:24', fareSummary: 'Est. ₹25 · 19 min', badge: 'Howrah Metro · Guide', eligible: true },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
    },
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    landmark: 'Charminar',
    distanceKm: '10.5 km',
    src: '/images/hyderabad.jpg',
    alt: 'Charminar minarets silhouetted in warm amber dawn fog with glowing streetlamps in Hyderabad',
    origin: 'Secunderabad Jn',
    originTime: '07:40',
    destination: 'Laad Bazaar · Charminar',
    caption: 'Charminar, Hyderabad — Old City corridor',
    credit: 'Editorial dawn study · Clarion',
    modes: {
      auto: { arrivalTime: '08:18', fareSummary: 'Est. ₹150 · 38 min', badge: 'Auto · Guide', eligible: true },
      cab: { arrivalTime: '08:14', fareSummary: 'Est. ₹240 · 34 min', badge: 'Cab · Guide', eligible: true },
      bike: { arrivalTime: '08:07', fareSummary: 'Est. ₹85 · 27 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '08:16', fareSummary: 'Est. ₹55 · 36 min', badge: 'Metro + auto · Guide', eligible: true },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Inner-city corridor', eligible: false },
    },
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    landmark: 'Vidhana Soudha',
    distanceKm: '10 km',
    src: '/images/bengaluru.jpg',
    alt: 'Vidhana Soudha dome and columns emerging through golden dawn mist along Cubbon avenue',
    origin: 'KSR Bengaluru · Exit B',
    originTime: '07:20',
    destination: 'Indiranagar 100ft Rd',
    caption: 'Vidhana Soudha, Bengaluru — central corridor',
    credit: 'Editorial dawn study · Clarion',
    modes: {
      auto: { arrivalTime: '07:55', fareSummary: 'Est. ₹170 · 35 min', badge: 'Auto · Guide', eligible: true },
      cab: { arrivalTime: '07:58', fareSummary: 'Est. ₹290 · 38 min', badge: 'Cab · Guide', eligible: true },
      bike: { arrivalTime: '07:46', fareSummary: 'Est. ₹95 · 26 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '07:48', fareSummary: 'Est. ₹60 · 28 min', badge: 'Namma Metro · Guide', eligible: true },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'City corridor', eligible: false },
    },
  },
  {
    id: 'varanasi',
    city: 'Varanasi',
    landmark: 'Ganga Ghat Dawn',
    distanceKm: '5.2 km',
    src: '/images/varanasi.jpg',
    alt: 'Early morning wooden boat silhouetted on the calm misty Ganga river at sunrise in Varanasi',
    origin: 'Varanasi Cantt Station',
    originTime: '05:45',
    destination: 'Dashashwamedh Ghat',
    caption: 'Ganga Sunrise, Varanasi — ghat corridor',
    credit: 'Photo: hyougushi (CC BY-SA 2.0)',
    modes: {
      auto: { arrivalTime: '06:12', fareSummary: 'Est. ₹110 · 27 min', badge: 'Auto · Guide', eligible: true },
      cab: { arrivalTime: '06:10', fareSummary: 'Est. ₹190 · 25 min', badge: 'Cab + ghat walk · Guide', eligible: true },
      bike: { arrivalTime: '06:03', fareSummary: 'Est. ₹65 · 18 min', badge: 'Bike · Guide', eligible: true },
      rail: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'Short city hop', eligible: false },
      flight: { arrivalTime: '—', fareSummary: 'Not offered', badge: 'VNS airport 24 km out', eligible: false },
    },
  },
];
