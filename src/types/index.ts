export interface MenuItem {
  id: string;
  category: string;
  name: string;
  gujName: string;
  price: number;
  description: string;
  gujDescription?: string;
  oil: string;
  water: string;
  isSpecial?: boolean;
  isJain?: boolean;
  spiciness?: "Mild" | "Medium" | "Spicy" | "Extra Spicy";
  badge?: string;
  image: string;
  portion?: string;
}

export interface Category {
  id: string;
  name: string;
  gujName: string;
  icon?: string;
}

export interface Outlet {
  id: string;
  isMain: boolean;
  tag: string;
  name: string;
  gujName?: string;
  gujaratiName?: string;
  shortAddress: string;
  fullAddress: string;
  gujAddress?: string;
  gujaratiAddress?: string;
  phone: string;
  timing: string;
  features: string[];
  mapQuery: string;
  instagram?: string;
  instagramHandle?: string;
}

export interface PurityGuarantee {
  icon: string;
  title: string;
  gujTitle: string;
  desc: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialNote?: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  gujComment?: string;
  date: string;
  favoriteDish: string;
}

export interface TableBookingForm {
  branchId: string;
  date: string;
  timeSlot: string;
  guests: number;
  name: string;
  phone: string;
  seatingPreference: "ac_hall" | "traditional_baithak" | "family_zone";
  specialRequest?: string;
}

export interface CateringInquiryForm {
  branchId: string;
  eventType: string;
  guestCount: number;
  date: string;
  name: string;
  phone: string;
  serviceType: "live_service" | "bulk_parcel";
  notes?: string;
}
