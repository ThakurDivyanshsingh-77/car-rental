import { Link } from "react-router-dom";
import { Fuel, Users, Settings2, MapPin, Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Car } from "@/data/mockData";

const CarCard = ({ car }: { car: Car }) => {
  return (
    <div className="premium-card group overflow-hidden">
      <div className="relative h-52 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {!car.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/60 backdrop-blur-sm">
            <span className="badge-danger text-sm">Unavailable</span>
          </div>
        )}
        
        {/* Rating badge */}
        <div className="absolute right-3 top-3 glass-card flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold">
          <Star className="h-3 w-3 fill-accent text-accent" />
          {car.rating}
        </div>

        {/* Quick view button on hover */}
        <Link to={`/cars/${car.id}`} className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-card/90 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 hover:bg-card">
          <ArrowUpRight className="h-4 w-4 text-foreground" />
        </Link>
      </div>

      <div className="p-5">
        <div className="mb-1.5 flex items-center justify-between">
          <h3 className="font-heading text-lg font-bold text-card-foreground">{car.name}</h3>
          <span className="rounded-full bg-primary/8 px-2.5 py-0.5 text-xs font-semibold text-primary">{car.brand}</span>
        </div>

        <div className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {car.location}
        </div>

        <div className="mb-5 flex items-center gap-3">
          {[
            { icon: Fuel, label: car.fuelType },
            { icon: Settings2, label: car.transmission },
            { icon: Users, label: `${car.seats}` },
          ].map((spec) => (
            <span key={spec.label} className="flex items-center gap-1 rounded-lg bg-secondary/80 px-2 py-1 text-xs text-muted-foreground">
              <spec.icon className="h-3 w-3" />{spec.label}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border/50 pt-4">
          <div>
            <span className="text-2xl font-bold text-foreground">${car.pricePerDay}</span>
            <span className="text-sm text-muted-foreground">/day</span>
          </div>
          <Link to={`/cars/${car.id}`}>
            <Button size="sm" variant="accent" disabled={!car.available}>
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
