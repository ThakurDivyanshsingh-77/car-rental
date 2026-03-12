import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Car from "./models/Car.js";
import User from "./models/User.js";

dotenv.config();
connectDB();

export const mockCars = [
  { name: "Tesla Model 3", brand: "Tesla", model: "Model 3", pricePerDay: 89, fuelType: "Electric", transmission: "Automatic", seats: 5, location: "Mumbai", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600", available: true, rating: 4.8, reviews: 124 },
  { name: "BMW 3 Series", brand: "BMW", model: "3 Series", pricePerDay: 120, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Delhi", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600", available: true, rating: 4.6, reviews: 89 },
  { name: "Toyota Fortuner", brand: "Toyota", model: "Fortuner", pricePerDay: 95, fuelType: "Diesel", transmission: "Automatic", seats: 7, location: "Bangalore", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600", available: true, rating: 4.5, reviews: 156 },
  { name: "Hyundai Creta", brand: "Hyundai", model: "Creta", pricePerDay: 55, fuelType: "Petrol", transmission: "Manual", seats: 5, location: "Pune", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600", available: false, rating: 4.3, reviews: 201 },
  { name: "Mercedes C-Class", brand: "Mercedes", model: "C-Class", pricePerDay: 150, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Mumbai", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600", available: true, rating: 4.9, reviews: 67 },
  { name: "Mahindra Thar", brand: "Mahindra", model: "Thar", pricePerDay: 70, fuelType: "Diesel", transmission: "Manual", seats: 4, location: "Jaipur", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600", available: true, rating: 4.7, reviews: 178 },
  { name: "Audi A4", brand: "Audi", model: "A4", pricePerDay: 130, fuelType: "Petrol", transmission: "Automatic", seats: 5, location: "Chennai", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600", available: true, rating: 4.6, reviews: 92 },
  { name: "Kia Seltos", brand: "Kia", model: "Seltos", pricePerDay: 50, fuelType: "Hybrid", transmission: "Automatic", seats: 5, location: "Hyderabad", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=600", available: true, rating: 4.4, reviews: 143 },
];

const importData = async () => {
  try {
    await Car.deleteMany();
    await User.deleteMany();

    await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "password123", // Will be hashed by pre-save
      role: "admin",
    });

    await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
    });

    await Car.insertMany(mockCars);

    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();
