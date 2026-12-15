export type MenuCourse =
  | 'Small Plates'
  | 'Wood-Fired Mains'
  | 'Signature Cocktails'
  | 'Weekend Brunch';

export type DietaryFilter = 'All' | 'Vegetarian' | 'Gluten-Free';

export type DietaryTag = 'Vegetarian' | 'Gluten-Free';

export interface MenuItem {
  id: string;
  name: string;
  course: MenuCourse;
  description: string;
  price: number;
  dietary: DietaryTag[];
  chefPick?: boolean;
  woodFired?: boolean;
  pairingNote?: string;
}

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  views: string;
  likes: string;
  image: string;
  credit: string;
  cameraSpec: string;
  caption: string;
  courseLink: MenuCourse;
}

export type OccasionType = 'Casual' | 'Birthday' | 'Date Night';

export interface ReservationData {
  partySize: number;
  date: string;
  timeSlot: string;
  occasion: OccasionType;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  dietaryNotes: string;
}

export interface PrivateDiningEnquiry {
  guests: number;
  spaceId: string;
  tierId: string;
  preferredDate: string;
  contactName: string;
  contactEmail: string;
  notes: string;
}
