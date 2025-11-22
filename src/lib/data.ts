import 'server-only';
import type { Tour, Category } from '@/types';

const tours: Tour[] = [
  {
    id: '1',
    title: 'Eiffel Tower Summit & City Tour',
    category: 'City Tour',
    price: 120.0,
    rating: 4.8,
    reviews: 1250,
    duration: 4,
    groupSize: 20,
    languages: ['English', 'French'],
    image: 'tour-paris',
    description: 'Experience Paris from its most iconic landmark. This tour includes skip-the-line access to the Eiffel Tower summit, followed by a comprehensive bus tour of the city\'s famous sights, including the Louvre, Notre Dame, and Champs-Élysées.',
    details: {
      highlights: [
        'Skip-the-line access to the Eiffel Tower summit',
        'Panoramic views of Paris',
        'Guided bus tour of major landmarks',
        'Informative commentary from an expert guide'
      ],
      inclusions: [
        'Eiffel Tower tickets (summit access)',
        '3-hour coach tour',
        'Professional guide',
        'Headsets to hear the guide clearly'
      ],
      meetingPoint: 'At the base of the Eiffel Tower, near the south pillar.'
    }
  },
  {
    id: '2',
    title: 'Ancient Rome: Colosseum, Roman Forum & Palatine Hill',
    category: 'Cultural',
    price: 95.0,
    rating: 4.9,
    reviews: 2340,
    duration: 3,
    groupSize: 15,
    languages: ['English', 'Italian', 'Spanish'],
    image: 'tour-rome',
    description: 'Step back in time to the age of gladiators and emperors. This guided tour offers priority access to the Colosseum, Roman Forum, and Palatine Hill, the most important archaeological sites in Rome.',
    details: {
      highlights: [
        'Walk through the ruins of the Roman Forum',
        'Discover the birthplace of Rome on Palatine Hill',
        'Priority entry to the mighty Colosseum',
        'Learn about the lives of gladiators and emperors'
      ],
      inclusions: [
        'Skip-the-line tickets for all three sites',
        'Expert licensed guide',
        'Small group size for a better experience',
        'Audio headsets'
      ],
      meetingPoint: 'Via dei Fori Imperiali, near the Colosseum metro station.'
    }
  },
  {
    id: '3',
    title: 'Kyoto\'s Temples and Geishas of Gion',
    category: 'Cultural',
    price: 150.0,
    rating: 4.7,
    reviews: 890,
    duration: 5,
    groupSize: 12,
    languages: ['English', 'Japanese'],
    image: 'tour-kyoto',
    description: 'Explore the serene beauty of Kyoto\'s most famous temples, including Kinkaku-ji (Golden Pavilion) and Fushimi Inari Shrine. The tour concludes with a walking tour of the historic Gion district, the heart of Kyoto\'s geisha culture.',
    details: {
      highlights: [
        'Visit the stunning Golden Pavilion (Kinkaku-ji)',
        'Walk through thousands of torii gates at Fushimi Inari',
        'Explore the traditional Gion district',
        'Chance to spot a real geisha or maiko'
      ],
      inclusions: [
        'Transportation between sites',
        'Entrance fees to temples',
        'Knowledgeable local guide',
        'Traditional green tea tasting'
      ],
      meetingPoint: 'In front of Kyoto Station, central exit.'
    }
  },
  {
    id: '4',
    title: 'Pyramids of Giza & Sphinx Half-Day Tour',
    category: 'Adventure',
    price: 75.0,
    rating: 4.6,
    reviews: 1800,
    duration: 4,
    groupSize: 25,
    languages: ['English', 'German', 'French'],
    image: 'tour-cairo',
    description: 'Witness the last remaining wonder of the ancient world. This half-day tour takes you to the Giza Plateau to marvel at the Great Pyramids and the enigmatic Sphinx. An optional camel ride is available.',
    details: {
      highlights: [
        'Gaze at the Great Pyramids of Giza',
        'Get up close to the Great Sphinx',
        'Learn about ancient Egyptian history',
        'Perfect photo opportunities'
      ],
      inclusions: [
        'Hotel pickup and drop-off in Cairo or Giza',
        'Egyptologist guide',
        'Entrance fees to the Giza Plateau',
        'Bottle of water'
      ],
      meetingPoint: 'Hotel lobby pickup included.'
    }
  },
    {
    id: '5',
    title: 'New York City: Statue of Liberty & Ellis Island',
    category: 'City Tour',
    price: 85.0,
    rating: 4.7,
    reviews: 3120,
    duration: 4,
    groupSize: 30,
    languages: ['English', 'Spanish'],
    image: 'tour-new-york',
    description: 'Visit two of America\'s most iconic symbols of freedom. This tour includes ferry access to both Liberty Island and Ellis Island, where you can explore the Statue of Liberty and the National Museum of Immigration.',
    details: {
      highlights: [
        'Close-up views of the Statue of Liberty',
        'Explore the Ellis Island National Museum of Immigration',
        'Stunning views of the Manhattan skyline',
        'Round-trip ferry transportation'
      ],
      inclusions: [
        'Ferry tickets',
        'Access to Liberty Island and Ellis Island grounds',
        'Audio guides for both islands',
      ],
      meetingPoint: 'Battery Park, in front of Castle Clinton.'
    }
  },
  {
    id: '6',
    title: 'Sydney Opera House Guided Tour',
    category: 'Cultural',
    price: 45.0,
    rating: 4.8,
    reviews: 980,
    duration: 1,
    groupSize: 25,
    languages: ['English'],
    image: 'tour-sydney',
    description: 'Go behind the scenes of one of the 20th century\'s most famous buildings. Discover the stories and secrets of the Sydney Opera House with this immersive 1-hour guided tour.',
    details: {
      highlights: [
        'Discover the history and architecture of the Opera House',
        'Visit theaters and foyers not open to the general public',
        'Learn about the famous performances held here',
        'Incredible photo opportunities inside the sails'
      ],
      inclusions: [
        '1-hour guided walking tour',
        'Expert guide',
        'Headsets for clear audio',
      ],
      meetingPoint: 'Welcome Centre on the Lower Concourse.'
    }
  },
  {
    id: '7',
    title: 'Rio de Janeiro: Christ the Redeemer by Train',
    category: 'City Tour',
    price: 90.0,
    rating: 4.9,
    reviews: 1500,
    duration: 4,
    groupSize: 20,
    languages: ['English', 'Portuguese'],
    image: 'tour-rio',
    description: 'Ascend Corcovado Mountain on a historic cog train to reach the iconic Christ the Redeemer statue. Enjoy breathtaking 360-degree views of Rio de Janeiro, including Sugarloaf Mountain and Copacabana Beach.',
    details: {
      highlights: [
        'Ride the scenic Corcovado Rack Railway',
        'Stand at the feet of the Christ the Redeemer statue',
        'Unparalleled panoramic views of Rio',
        'Travel through the Tijuca National Park'
      ],
      inclusions: [
        'Round-trip cog train ticket',
        'Entrance ticket to Christ the Redeemer',
        'Hotel pickup and drop-off from select areas',
        'Professional tour guide'
      ],
      meetingPoint: 'Hotel pickup or a central meeting point in Copacabana.'
    }
  },
  {
    id: '8',
    title: 'Barcelona: Sagrada Familia Fast-Track Access',
    category: 'Cultural',
    price: 65.0,
    rating: 4.8,
    reviews: 4200,
    duration: 1.5,
    groupSize: 20,
    languages: ['English', 'Spanish', 'German'],
    image: 'tour-barcelona',
    description: 'Skip the long lines to explore Gaudí\'s unfinished masterpiece, the Sagrada Familia. A knowledgeable guide will explain the fascinating history and symbolism of this unique basilica.',
    details: {
      highlights: [
        'Fast-track entry to the Sagrada Familia',
        'Learn about Gaudí\'s architectural vision',
        'Marvel at the stunning stained-glass windows',
        'Understand the ongoing construction'
      ],
      inclusions: [
        'Skip-the-line entrance ticket',
        'Expert art historian guide',
        'Small group tour',
        'Headsets'
      ],
      meetingPoint: 'In front of the main entrance on Carrer de la Marina.'
    }
  },
];

export async function getTours({
  search,
  page = 1,
  limit = 12
}: {
  search?: string;
  page?: number;
  limit?: number;
}): Promise<Tour[]> {
  let filteredTours = tours;

  if (search) {
    const lowercasedSearch = search.toLowerCase();
    filteredTours = tours.filter(tour =>
      tour.title.toLowerCase().includes(lowercasedSearch) ||
      tour.description.toLowerCase().includes(lowercasedSearch) ||
      tour.category.toLowerCase().includes(lowercasedSearch)
    );
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return filteredTours.slice(startIndex, endIndex);
}

export async function getTourById(id: string): Promise<Tour | undefined> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return tours.find(tour => tour.id === id);
}

export async function getCategories(): Promise<Category[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return [
    { id: 'cat1', name: 'City Tour' },
    { id: 'cat2', name: 'Adventure' },
    { id: 'cat3', name: 'Cultural' },
    { id: 'cat4', name: 'Food' },
    { id: 'cat5', name: 'Nature' },
  ];
}

export async function addTour(tourData: Omit<Tour, 'id'>): Promise<Tour> {
    const newTour: Tour = {
        id: `tour_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        ...tourData
    };
    
    // Add to the beginning of the array so it appears first
    tours.unshift(newTour);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return newTour;
}
