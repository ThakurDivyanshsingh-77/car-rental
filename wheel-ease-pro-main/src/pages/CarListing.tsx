import { useState, useMemo, useEffect } from "react";
import axios from "axios";
import CarCard from "@/components/CarCard";
import CarCardSkeleton from "@/components/CarCardSkeleton";
import SearchFilter from "@/components/SearchFilter";

// Define an interface directly in the file for temporary usage or rely on implicit types
export interface Car {
  id: string;
  _id?: string;
  name: string;
  brand: string;
  model: string;
  pricePerDay: number;
  fuelType: string;
  transmission: string;
  seats: number;
  location: string;
  image: string;
  available: boolean;
  rating: number;
  reviews: number;
}

const CarListing = () => {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("all");
  const [fuel, setFuel] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [allCars, setAllCars] = useState<Car[]>([]);

  // Fetch data from backend
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await axios.get("/api/cars");
        const mappedCars = data.map((c: any) => ({ ...c, id: c._id }));
        setAllCars(mappedCars);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching cars:", error);
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const filtered = useMemo(() => {
    let cars = [...allCars];
    if (search) cars = cars.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
    if (brand !== "all") cars = cars.filter((c) => c.brand === brand);
    if (fuel !== "all") cars = cars.filter((c) => c.fuelType === fuel);
    if (sort === "price-asc") cars.sort((a, b) => a.pricePerDay - b.pricePerDay);
    else if (sort === "price-desc") cars.sort((a, b) => b.pricePerDay - a.pricePerDay);
    else if (sort === "rating") cars.sort((a, b) => b.rating - a.rating);
    return cars;
  }, [search, brand, fuel, sort, allCars]);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">Our Fleet</h1>
      <p className="mb-8 text-muted-foreground">Choose from our wide selection of premium vehicles</p>
      <SearchFilter search={search} onSearch={setSearch} brand={brand} onBrand={setBrand} fuel={fuel} onFuel={setFuel} sort={sort} onSort={setSort} />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading ? (
          // Show skeletons while loading
          Array.from({ length: 8 }).map((_, index) => (
            <CarCardSkeleton key={index} />
          ))
        ) : (
          // Show actual cars after loading
          filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))
        )}
      </div>
      {!loading && filtered.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">No cars match your filters.</div>
      )}
    </div>
  );
};

export default CarListing;
