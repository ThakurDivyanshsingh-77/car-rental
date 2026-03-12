import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Fuel, Users, Settings2, MapPin, Star, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [pickup, setPickup] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await axios.get(`/api/cars/${id}`);
        setCar({ ...data, id: data._id });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching car:", error);
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
        <p>Loading car details...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground">Car Not Found</h2>
          <Link to="/cars" className="mt-4 inline-block text-primary hover:underline">Back to Cars</Link>
        </div>
      </div>
    );
  }

  const days = pickup && returnDate ? Math.max(1, Math.ceil((new Date(returnDate).getTime() - new Date(pickup).getTime()) / 86400000)) : 0;
  const total = days * car.pricePerDay;

  const handleBook = async () => {
    const userInfoStr = localStorage.getItem("userInfo");
    const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

    if (!userInfo) {
      toast.error("Please login to book a car");
      navigate("/login");
      return;
    }
    if (!pickup || !returnDate) { 
        toast.error("Please select pickup and return dates"); 
        return; 
    }
    
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post("/api/bookings", { car: car._id, pickupDate: pickup, returnDate, totalPrice: total }, config);
      toast.success(`Booking confirmed for ${car.name}! Total: $${total}`);
      navigate("/dashboard");
    } catch (error) {
      toast.error("Failed to create booking");
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <Link to="/cars" className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Cars
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <img src={car.image} alt={car.name} className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105" />
        </div>

        {/* Details */}
        <div className="animate-slide-in-right">
          <div className="mb-3 flex items-center gap-2">
            <span className="badge-info">{car.brand}</span>
            {car.available ? (
              <span className="badge-success">Available</span>
            ) : (
              <span className="badge-danger">Unavailable</span>
            )}
          </div>
          <h1 className="mb-3 font-heading text-4xl font-bold text-foreground">{car.name}</h1>
          <div className="mb-6 flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-accent text-accent" /> {car.rating}</span>
            <span className="text-border">•</span>
            <span>{car.reviews} reviews</span>
            <span className="text-border">•</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {car.location}</span>
          </div>

          {/* Specs */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            {[
              { icon: Fuel, label: "Fuel", value: car.fuelType },
              { icon: Settings2, label: "Transmission", value: car.transmission },
              { icon: Users, label: "Seats", value: `${car.seats} seats` },
            ].map((spec) => (
              <div key={spec.label} className="stat-card text-center">
                <spec.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                <p className="text-xs text-muted-foreground">{spec.label}</p>
                <p className="font-heading text-sm font-bold text-foreground">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Includes */}
          <div className="mb-6 flex flex-wrap gap-3">
            {["Free Cancellation", "Insurance Included", "Unlimited Mileage"].map(f => (
              <span key={f} className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                <Check className="h-3 w-3" /> {f}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="mb-5">
            <span className="font-heading text-4xl font-bold text-foreground">${car.pricePerDay}</span>
            <span className="text-base text-muted-foreground">/day</span>
          </div>

          {/* Booking Form */}
          <div className="premium-card p-6">
            <h3 className="mb-5 flex items-center gap-2 font-heading text-lg font-bold text-card-foreground">
              <Shield className="h-5 w-5 text-primary" /> Book This Car
            </h3>
            <div className="mb-4 grid grid-cols-2 gap-4">
              <div>
                <Label className="mb-1.5 text-xs font-medium text-muted-foreground">Pickup Date</Label>
                <Input type="date" value={pickup} onChange={(e) => setPickup(e.target.value)} className="premium-input" />
              </div>
              <div>
                <Label className="mb-1.5 text-xs font-medium text-muted-foreground">Return Date</Label>
                <Input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className="premium-input" />
              </div>
            </div>
            {days > 0 && (
              <div className="mb-5 overflow-hidden rounded-xl border border-border bg-secondary/50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{days} day{days > 1 ? "s" : ""} × ${car.pricePerDay}</span>
                  <span className="font-heading text-xl font-bold text-foreground">${total}</span>
                </div>
              </div>
            )}
            <Button variant="accent" className="w-full" size="lg" disabled={!car.available} onClick={handleBook}>
              Confirm Booking
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
