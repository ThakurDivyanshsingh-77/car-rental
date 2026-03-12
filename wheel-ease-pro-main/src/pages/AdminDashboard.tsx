import { Car, Users, CalendarDays, DollarSign, Plus, Pencil, Trash2, TrendingUp, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const statusBadge: Record<string, string> = {
  Confirmed: "badge-success",
  Pending: "badge-warning",
  Cancelled: "badge-danger",
  Completed: "badge-info",
};

const AdminDashboard = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const navigate = useNavigate();

  const userInfoStr = localStorage.getItem("userInfo");
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  useEffect(() => {
    if (!userInfo || userInfo.role !== "admin") {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const [carsRes, bookingsRes, usersRes] = await Promise.all([
          axios.get("/api/cars", config),
          axios.get("/api/bookings", config),
          axios.get("/api/auth/users", config)
        ]);
        setCars(carsRes.data.map((c: any) => ({ ...c, id: c._id })));
        setBookings(bookingsRes.data.map((b: any) => ({ ...b, id: b._id, carName: b.car?.name })));
        setUsers(usersRes.data);
      } catch (error) {
        toast.error("Failed to fetch admin data");
      }
    };
    fetchData();
  }, [navigate]);

  const stats = useMemo(() => [
    { icon: Car, label: "Total Cars", value: cars.length, change: "", gradient: "gradient-primary" },
    { icon: CalendarDays, label: "Bookings", value: bookings.length, change: "", gradient: "gradient-accent" },
    { icon: Users, label: "Users", value: users.length.toLocaleString(), change: "", gradient: "gradient-dark" },
    { icon: DollarSign, label: "Revenue", value: `$${bookings.reduce((acc, curr) => acc + curr.totalPrice, 0).toLocaleString()}`, change: "", gradient: "gradient-primary" },
  ], [cars, bookings, users]);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const handleDeleteCar = async (carId: string) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;
    
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`/api/cars/${carId}`, config);
      
      setCars(cars.filter(c => c.id !== carId));
      toast.success("Car deleted successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete car");
    }
  };

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.put(`/api/bookings/${bookingId}/status`, { status: newStatus }, config);
      
      setBookings(bookings.map(b => 
        b.id === bookingId ? { ...b, status: newStatus } : b
      ));
      
      toast.success("Booking status updated");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Monitor and manage your fleet</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="accent" onClick={() => navigate("/admin/add-car")} className="gap-2"><Plus className="h-4 w-4" /> Add Car</Button>
          <Button variant="outline" onClick={handleLogout} className="text-destructive hover:bg-destructive/10"><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="stat-card opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="mb-4 flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.gradient} shadow-lg`}>
                <s.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-success">
                <TrendingUp className="h-3 w-3" /> {s.change}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="font-heading text-3xl font-bold text-card-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Cars Table */}
      <div className="mb-10">
        <h2 className="mb-5 font-heading text-xl font-bold text-foreground">Manage Cars</h2>
        <div className="premium-table">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Car</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price/Day</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id} className="border-b border-border/50 transition-colors last:border-0 hover:bg-secondary/20">
                  <td className="flex items-center gap-3 px-5 py-4">
                    <img src={car.image} alt={car.name} className="h-11 w-11 rounded-xl object-cover shadow-sm" />
                    <span className="font-semibold text-card-foreground">{car.name}</span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{car.brand}</td>
                  <td className="px-5 py-4 font-bold text-foreground">${car.pricePerDay}</td>
                  <td className="px-5 py-4 text-muted-foreground">{car.location}</td>
                  <td className="px-5 py-4">
                    <span className={car.available ? "badge-success" : "badge-danger"}>
                      {car.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/edit-car/${car.id}`)} className="h-9 w-9 rounded-xl hover:bg-primary/10 hover:text-primary"><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteCar(car.id)} className="h-9 w-9 rounded-xl text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Bookings */}
      <div>
        <h2 className="mb-5 font-heading text-xl font-bold text-foreground">Recent Bookings</h2>
        <div className="premium-table">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Car</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Dates</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border/50 transition-colors last:border-0 hover:bg-secondary/20">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{b.id.substring(0, 8)}</td>
                  <td className="px-5 py-4 font-semibold text-card-foreground">{b.carName}</td>
                  <td className="px-5 py-4 text-muted-foreground">{new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</td>
                  <td className="px-5 py-4 font-bold text-foreground">${b.totalPrice}</td>
                  <td className="px-5 py-4">
                    <select
                      className={`h-8 w-28 rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wider ${statusBadge[b.status] || "badge-info"}`}
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                    >
                      <option value="Pending" className="bg-background text-foreground">Pending</option>
                      <option value="Confirmed" className="bg-background text-foreground">Confirmed</option>
                      <option value="Completed" className="bg-background text-foreground">Completed</option>
                      <option value="Cancelled" className="bg-background text-foreground">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users List */}
      <div className="mt-10 mb-10">
        <h2 className="mb-5 font-heading text-xl font-bold text-foreground">Registered Users</h2>
        <div className="premium-table">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-border/50 transition-colors last:border-0 hover:bg-secondary/20">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{u._id.substring(0, 8)}</td>
                  <td className="px-5 py-4 font-semibold text-card-foreground">{u.name}</td>
                  <td className="px-5 py-4 text-muted-foreground">{u.email}</td>
                  <td className="px-5 py-4">
                    <span className={u.role === "admin" ? "badge-primary" : "badge-secondary"}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
