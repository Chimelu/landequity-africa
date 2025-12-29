// Property management utility with localStorage - Land Only

export interface Property {
  id: number;
  title: string;
  location: string;
  type: "Land";
  propertyType?: string;
  price: string;
  image: string;
  images?: string[];
  status: "FOR SALE";
  area?: string;
  description?: string;
  features?: string[];
}

const STORAGE_KEY = "landequity_properties";

// Initialize with default land properties if localStorage is empty
const defaultProperties: Property[] = [
  {
    id: 1,
    title: "Prime Commercial Land",
    location: "Port Harcourt",
    type: "Land",
    propertyType: "COMMERCIAL LAND",
    price: "₦45,000,000",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop&q=80",
    status: "FOR SALE",
  },
  {
    id: 2,
    title: "Residential Plot",
    location: "Kaduna",
    type: "Land",
    propertyType: "RESIDENTIAL LAND",
    price: "₦28,000,000",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop&q=80",
    status: "FOR SALE",
  },
  {
    id: 3,
    title: "Development Land",
    location: "Lagos",
    type: "Land",
    propertyType: "DEVELOPMENT LAND",
    price: "₦75,000,000",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop&q=80",
    status: "FOR SALE",
  },
];

export function getProperties(): Property[] {
  if (typeof window === "undefined") return defaultProperties;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Initialize with default properties
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProperties));
    return defaultProperties;
  } catch (error) {
    console.error("Error reading properties from localStorage:", error);
    return defaultProperties;
  }
}

export function saveProperties(properties: Property[]): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (error) {
    console.error("Error saving properties to localStorage:", error);
  }
}

export function addProperty(property: Omit<Property, "id">): Property {
  const properties = getProperties();
  const newId = properties.length > 0 
    ? Math.max(...properties.map(p => p.id)) + 1 
    : 1;
  
  const newProperty: Property = {
    ...property,
    id: newId,
  };
  
  properties.push(newProperty);
  saveProperties(properties);
  return newProperty;
}

export function updateProperty(id: number, updates: Partial<Property>): Property | null {
  const properties = getProperties();
  const index = properties.findIndex(p => p.id === id);
  
  if (index === -1) return null;
  
  properties[index] = { ...properties[index], ...updates };
  saveProperties(properties);
  return properties[index];
}

export function deleteProperty(id: number): boolean {
  const properties = getProperties();
  const filtered = properties.filter(p => p.id !== id);
  
  if (filtered.length === properties.length) return false;
  
  saveProperties(filtered);
  return true;
}

export function getPropertyById(id: number): Property | null {
  const properties = getProperties();
  return properties.find(p => p.id === id) || null;
}

