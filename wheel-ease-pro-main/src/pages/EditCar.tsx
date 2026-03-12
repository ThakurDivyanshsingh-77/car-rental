import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, X, Car } from "lucide-react";

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    model: "",
    pricePerDay: 0,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    location: "",
    image: "",
    available: true,
  });

  useEffect(() => {
    const userInfoStr = localStorage.getItem("userInfo");
    const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;
    if (!userInfo || userInfo.role !== "admin") {
      navigate("/");
      return;
    }

    const fetchCar = async () => {
      try {
        const { data } = await axios.get(`/api/cars/${id}`);
        setFormData({
          name: data.name,
          brand: data.brand,
          model: data.model,
          pricePerDay: data.pricePerDay,
          fuelType: data.fuelType,
          transmission: data.transmission,
          seats: data.seats,
          location: data.location,
          image: data.image,
          available: data.available !== false,
        });
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to fetch car details");
        navigate("/admin");
      } finally {
        setFetching(false);
      }
    };

    fetchCar();
  }, [id, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userInfoStr = localStorage.getItem("userInfo");
      const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };

      await axios.put(`/api/cars/${id}`, formData, config);
      toast.success("Car updated successfully!");
      navigate("/admin");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update car");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mx-auto max-w-2xl animate-fade-in-up">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Edit Car</h1>
            <p className="mt-1 text-muted-foreground">Update details for {formData.name}</p>
          </div>
          <Button variant="ghost" onClick={() => navigate("/admin")} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="glass-card rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Car Name <span className="text-destructive">*</span></label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Car className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <Input
                    name="name"
                    required
                    placeholder="e.g. Tesla Model 3"
                    className="pl-10"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Brand <span className="text-destructive">*</span></label>
                <Input
                  name="brand"
                  required
                  placeholder="e.g. Tesla"
                  value={formData.brand}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Model <span className="text-destructive">*</span></label>
                <Input
                  name="model"
                  required
                  placeholder="e.g. Model 3"
                  value={formData.model}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Price Per Day ($) <span className="text-destructive">*</span></label>
                <Input
                  name="pricePerDay"
                  type="number"
                  required
                  min="0"
                  value={formData.pricePerDay}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Fuel Type</label>
                <select
                  name="fuelType"
                  className="flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.fuelType}
                  onChange={handleChange}
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Transmission</label>
                <select
                  name="transmission"
                  className="flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.transmission}
                  onChange={handleChange}
                >
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Seats</label>
                <Input
                  name="seats"
                  type="number"
                  required
                  min="2"
                  max="9"
                  value={formData.seats}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Location <span className="text-destructive">*</span></label>
                <Input
                  name="location"
                  required
                  placeholder="e.g. New York, NY"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Image URL <span className="text-destructive">*</span></label>
              <Input
                name="image"
                required
                placeholder="https://example.com/image.jpg"
                value={formData.image}
                onChange={handleChange}
              />
              {formData.image && (
                <div className="mt-3 overflow-hidden rounded-xl border border-border">
                  <img src={formData.image} alt="Preview" className="h-48 w-full object-cover" />
                </div>
              )}
            </div>
            
            <div className="pt-2">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground cursor-pointer group">
                <input
                  type="checkbox"
                  name="available"
                  className="h-4 w-4 rounded border-input text-primary focus:ring-primary/50"
                  checked={formData.available}
                  onChange={handleChange}
                />
                <span className="group-hover:text-primary transition-colors">Car is available for booking</span>
              </label>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => navigate("/admin")}>
                Cancel
              </Button>
              <Button type="submit" variant="premium" disabled={loading} className="gap-2">
                <Save className="h-4 w-4" />
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditCar;
