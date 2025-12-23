/**
 * Mock lead dataset - Indian locations for realistic testing
 * Follows factory pattern for easy data generation
 */

import type { Lead } from "@/types";

export const MOCK_LEADS: Lead[] = [
  {
    id: "lead_001",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    location: {
      address: "45, MG Road",
      city: "Bangalore",
      coords: { latitude: 12.9716, longitude: 77.5946 },
    },
    matchScore: 92,
    status: "new",
    createdAt: "2024-12-22T08:00:00Z",
  },
  {
    id: "lead_002",
    name: "Priya Sharma",
    phone: "+91 87654 32109",
    email: "priya.sharma@email.com",
    location: {
      address: "12, Linking Road",
      city: "Mumbai",
      coords: { latitude: 19.076, longitude: 72.8777 },
    },
    matchScore: 85,
    status: "new",
    createdAt: "2024-12-22T09:30:00Z",
  },
  {
    id: "lead_003",
    name: "Amit Patel",
    phone: "+91 76543 21098",
    email: "amit.patel@email.com",
    location: {
      address: "78, CG Road",
      city: "Ahmedabad",
      coords: { latitude: 23.0225, longitude: 72.5714 },
    },
    matchScore: 78,
    status: "contacted",
    createdAt: "2024-12-21T14:00:00Z",
  },
  {
    id: "lead_004",
    name: "Sneha Reddy",
    phone: "+91 65432 10987",
    email: "sneha.reddy@email.com",
    location: {
      address: "34, Jubilee Hills",
      city: "Hyderabad",
      coords: { latitude: 17.385, longitude: 78.4867 },
    },
    matchScore: 88,
    status: "new",
    createdAt: "2024-12-22T07:00:00Z",
  },
  {
    id: "lead_005",
    name: "Vikram Singh",
    phone: "+91 54321 09876",
    email: "vikram.singh@email.com",
    location: {
      address: "56, Connaught Place",
      city: "New Delhi",
      coords: { latitude: 28.6139, longitude: 77.209 },
    },
    matchScore: 65,
    status: "new",
    createdAt: "2024-12-22T10:00:00Z",
  },
  {
    id: "lead_006",
    name: "Ananya Iyer",
    phone: "+91 43210 98765",
    email: "ananya.iyer@email.com",
    location: {
      address: "23, Anna Salai",
      city: "Chennai",
      coords: { latitude: 13.0827, longitude: 80.2707 },
    },
    matchScore: 72,
    status: "new",
    createdAt: "2024-12-21T16:00:00Z",
  },
  {
    id: "lead_007",
    name: "Rohit Verma",
    phone: "+91 32109 87654",
    email: "rohit.verma@email.com",
    location: {
      address: "89, Park Street",
      city: "Kolkata",
      coords: { latitude: 22.5726, longitude: 88.3639 },
    },
    matchScore: 81,
    status: "new",
    createdAt: "2024-12-22T06:00:00Z",
  },
  {
    id: "lead_008",
    name: "Kavita Nair",
    phone: "+91 21098 76543",
    email: "kavita.nair@email.com",
    location: {
      address: "67, FC Road",
      city: "Pune",
      coords: { latitude: 18.5204, longitude: 73.8567 },
    },
    matchScore: 95,
    status: "new",
    createdAt: "2024-12-22T11:00:00Z",
  },
  {
    id: "lead_009",
    name: "Suresh Menon",
    phone: "+91 10987 65432",
    email: "suresh.menon@email.com",
    location: {
      address: "11, MG Road",
      city: "Kochi",
      coords: { latitude: 9.9312, longitude: 76.2673 },
    },
    matchScore: 58,
    status: "declined",
    createdAt: "2024-12-20T12:00:00Z",
  },
  {
    id: "lead_010",
    name: "Meera Joshi",
    phone: "+91 09876 54321",
    email: "meera.joshi@email.com",
    location: {
      address: "44, Civil Lines",
      city: "Jaipur",
      coords: { latitude: 26.9124, longitude: 75.7873 },
    },
    matchScore: 83,
    status: "new",
    createdAt: "2024-12-22T05:00:00Z",
  },
];

/**
 * Factory function to create a new lead
 */
export const createLead = (partial: Partial<Lead>): Lead => ({
  id: `lead_${Date.now()}`,
  name: "",
  phone: "",
  email: "",
  location: {
    address: "",
    city: "",
    coords: { latitude: 0, longitude: 0 },
  },
  matchScore: 0,
  status: "new",
  createdAt: new Date().toISOString(),
  ...partial,
});
