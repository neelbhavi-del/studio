export type Tour = {
  id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  duration: number; // in hours
  groupSize: number;
  languages: string[];
  image: string; // Corresponds to placeholder id
  description: string;
  details: {
    highlights: string[];
    inclusions: string[];
    meetingPoint: string;
  };
};

export type Category = {
  id: string;
  name: string;
};

export type Enquiry = {
    id: string;
    name: string;
    email: string;
    phone?: string;
    destination: string;
    dates?: string;
    message: string;
    date: string; // ISO date string
    status: 'new' | 'contacted' | 'booked';
};
