export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  pricePerDay: number;
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  transmission: "Automatic" | "Manual";
  seats: number;
  location: string;
  image: string;
  available: boolean;
  rating: number;
  reviews: number;
}

export interface Booking {
  id: string;
  carId: string;
  carName: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  status: "Confirmed" | "Pending" | "Cancelled" | "Completed";
  createdAt: string;
}

export const mockCars: Car[] = [
  { id: "1", name: "Tesla Model 3", brand: "Tesla", model: "Model 3", pricePerDay: 89, fuelType: "Electric", transmission: "Automatic", seats: 5, location: "Mumbai", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600", available: true, rating: 4.8, reviews: 124 },
  { id: "2", name: "BMW 3 Series", brand: "BMW", model: "3 Series", pricePerDay: 120, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Delhi", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600", available: true, rating: 4.6, reviews: 89 },
  { id: "3", name: "Toyota Fortuner", brand: "Toyota", model: "Fortuner", pricePerDay: 95, fuelType: "Diesel", transmission: "Automatic", seats: 7, location: "Bangalore", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600", available: true, rating: 4.5, reviews: 156 },
  { id: "4", name: "Hyundai Creta", brand: "Hyundai", model: "Creta", pricePerDay: 55, fuelType: "Petrol", transmission: "Manual", seats: 5, location: "Pune", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600", available: false, rating: 4.3, reviews: 201 },
  { id: "5", name: "Mercedes C-Class", brand: "Mercedes", model: "C-Class", pricePerDay: 150, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Mumbai", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600", available: true, rating: 4.9, reviews: 67 },
  { id: "6", name: "Mahindra Thar", brand: "Mahindra", model: "Thar", pricePerDay: 70, fuelType: "Diesel", transmission: "Manual", seats: 4, location: "Jaipur", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600", available: true, rating: 4.7, reviews: 178 },
  { id: "7", name: "Audi A4", brand: "Audi", model: "A4", pricePerDay: 130, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Chennai", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600", available: true, rating: 4.6, reviews: 92 },
  { id: "8", name: "Kia Seltos", brand: "Kia", model: "Seltos", pricePerDay: 50, fuelType: "Hybrid", transmission: "Automatic", seats: 5, location: "Hyderabad", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=600", available: true, rating: 4.4, reviews: 143 },
];

export const mockBookings: Booking[] = [
  { id: "BK001", carId: "1", carName: "Tesla Model 3", pickupDate: "2026-03-15", returnDate: "2026-03-18", totalPrice: 267, status: "Confirmed", createdAt: "2026-03-10" },
  { id: "BK002", carId: "3", carName: "Toyota Fortuner", pickupDate: "2026-03-20", returnDate: "2026-03-25", totalPrice: 475, status: "Pending", createdAt: "2026-03-09" },
  { id: "BK003", carId: "5", carName: "Mercedes C-Class", pickupDate: "2026-02-10", returnDate: "2026-02-14", totalPrice: 600, status: "Completed", createdAt: "2026-02-08" },
  { id: "BK004", carId: "2", carName: "BMW 3 Series", pickupDate: "2026-01-05", returnDate: "2026-01-08", totalPrice: 360, status: "Cancelled", createdAt: "2026-01-03" },
];

export const adminStats = {
  totalCars: 48,
  totalBookings: 312,
  totalUsers: 1205,
  revenue: 45890,
};
