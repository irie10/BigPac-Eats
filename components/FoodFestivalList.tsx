
import React, { useState, useMemo, useCallback } from 'react';
import { useTranslation } from '../../contexts/TranslationContext'; 
import { TentIcon } from './Icons';

// --- Type Definitions ---
export type FestivalRegion = 'all' | 'EU' | 'UK' | 'US' | 'CAN' | 'AUS' | 'ASIA' | 'LATAM';

export interface FoodFestival {
  id: string;
  name: string;
  location: string;
  dates: string;
  description: string;
  region: Exclude<FestivalRegion, 'all'>;
  imageUrl: string;
}

// --- Expanded Simulated Data ---
const foodFestivalsData: FoodFestival[] = [
  {
    id: 'f1',
    name: 'Taste of London',
    location: 'London, UK',
    dates: '2024-06-12 to 2024-06-16',
    description: 'Experience London\'s best restaurants and chefs in Regent\'s Park. A must-visit for foodies!',
    region: 'UK',
    imageUrl: 'https://images.unsplash.com/photo-1540325492928-875c7423e1e9?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f2',
    name: 'Smorgasburg NYC',
    location: 'Brooklyn, US',
    dates: 'Weekends, April - October',
    description: 'The largest open-air food market in America, featuring 100 local vendors in a vibrant setting.',
    region: 'US',
    imageUrl: 'https://images.unsplash.com/photo-1533089420650-711756570c91?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f3',
    name: 'Münchner Frühlingsfest',
    location: 'Munich, Germany',
    dates: '2025-04-26 to 2025-05-12',
    description: 'Munich\'s Spring Festival, featuring traditional Bavarian cuisine, beer tents, and carnival rides.',
    region: 'EU',
    imageUrl: 'https://images.unsplash.com/photo-1574768390192-3a3a41b2e2d9?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f11',
    name: 'Hong Kong Wine & Dine Festival',
    location: 'Central Harbourfront, HK',
    dates: '2024-10-24 to 2024-10-27',
    description: 'World-class wines and signature dishes from top HK restaurants against the stunning Victoria Harbour skyline.',
    region: 'ASIA',
    imageUrl: 'https://images.unsplash.com/photo-1513415277900-a62401e19be4?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f12',
    name: 'Mistura Food Festival',
    location: 'Lima, Peru',
    dates: '2024-09-05 to 2024-09-14',
    description: 'Latin America\'s largest food festival, celebrating Peru\'s rich culinary diversity from the Andes to the Amazon.',
    region: 'LATAM',
    imageUrl: 'https://images.unsplash.com/photo-1526233501978-92a373703bc1?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f13',
    name: 'Copenhagen Cooking',
    location: 'Copenhagen, Denmark',
    dates: '2024-08-16 to 2024-08-25',
    description: 'A tribute to Nordic gastronomy, highlighting sustainability and local produce through unique pop-up events.',
    region: 'EU',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f14',
    name: 'World Gourmet Summit',
    location: 'Singapore',
    dates: '2025-04-01 to 2025-04-30',
    description: 'A month-long celebration of fine dining, featuring Michelin-starred chefs and exclusive wine-pairing dinners.',
    region: 'ASIA',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f15',
    name: 'La Tomatina Food Fight',
    location: 'Buñol, Spain',
    dates: 'Last Wednesday of August',
    description: 'While famous for the tomato fight, the festival also features paella-cooking contests and traditional Spanish street food.',
    region: 'EU',
    imageUrl: 'https://images.unsplash.com/photo-1541014741259-df549fa9ba6f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f16',
    name: 'Tokyo Ramen Show',
    location: 'Komazawa Olympic Park, JP',
    dates: 'Late October',
    description: 'Sample diverse regional ramen styles from all over Japan in one massive open-air event.',
    region: 'ASIA',
    imageUrl: 'https://images.unsplash.com/photo-1557872246-3fa296330560?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f4',
    name: 'PoutineFest Ottawa',
    location: 'Ottawa, Canada',
    dates: '2024-05-02 to 2024-05-05',
    description: 'Celebrate Canada\'s iconic dish with creative poutine variations from across the country.',
    region: 'CAN',
    imageUrl: 'https://images.unsplash.com/photo-1596706935292-167825b42d1f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f5',
    name: 'Melbourne Food & Wine Festival',
    location: 'Melbourne, Australia',
    dates: '2025-03-22 to 2025-03-31',
    description: 'A vibrant celebration of Victorian food and wine, with events held across the city.',
    region: 'AUS',
    imageUrl: 'https://images.unsplash.com/photo-1550269399-52e89d13778a?q=80&w=2070&auto=format&fit=crop',
  }
];

interface FoodFestivalListProps {
  onBackToMenu: () => void;
}

const FoodFestivalList: React.FC<FoodFestivalListProps> = ({ onBackToMenu }) => {
  const { t } = useTranslation();
  const [selectedRegion, setSelectedRegion] = useState<FestivalRegion>('all');

  const filteredFestivals = useMemo(() => {
    if (selectedRegion === 'all') {
      return foodFestivalsData;
    }
    return foodFestivalsData.filter(festival => festival.region === selectedRegion);
  }, [selectedRegion]);

  const regions: { id: FestivalRegion; name: string }[] = useMemo(() => [
    { id: 'all', name: 'All Regions' },
    { id: 'EU', name: 'Europe' },
    { id: 'UK', name: 'UK' },
    { id: 'US', name: 'USA' },
    { id: 'CAN', name: 'Canada' },
    { id: 'AUS', name: 'Australia' },
    { id: 'ASIA', name: 'Asia' },
    { id: 'LATAM', name: 'Latin America' },
  ], []);

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-5xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3 uppercase">
          <TentIcon className="w-10 h-10 inline-block mr-3" />
          Global Food Festivals
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {regions.map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all
                ${selectedRegion === region.id
                  ? 'bg-[#EF4444] text-white shadow-lg scale-105'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}
              `}
            >
              {region.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFestivals.map((festival) => (
            <div key={festival.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-700 flex flex-col group">
              <div className="relative overflow-hidden h-48">
                <img src={festival.imageUrl} alt={festival.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-black/60 px-3 py-1 rounded-full text-xs font-bold text-[#FACC15]">{festival.region}</div>
              </div>
              <div className="p-5 flex-grow flex flex-col">
                <h4 className="text-xl font-bold text-white mb-2">{festival.name}</h4>
                <p className="text-[#FACC15] text-sm font-semibold mb-1">📍 {festival.location}</p>
                <p className="text-gray-400 text-xs mb-3 italic">🗓️ {festival.dates}</p>
                <p className="text-gray-300 text-sm flex-grow">{festival.description}</p>
                <button className="mt-4 w-full bg-gray-700 py-2 rounded-lg text-sm font-bold hover:bg-[#EF4444] transition-colors">
                  Interested
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onBackToMenu}
          className="mt-12 block w-full text-gray-500 hover:text-[#FACC15] text-center font-bold"
        >
          &larr; Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default FoodFestivalList;
