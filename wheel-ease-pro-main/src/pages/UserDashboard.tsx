import { User, CalendarDays, Car, LogOut, Heart, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const statusBadge: Record<string, string> = {
  Confirmed: "badge-success",
  Pending: "badge-warning",
  Cancelled: "badge-danger",
  Completed: "badge-info",
};

const UserDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const navigate = useNavigate();
  
  const userInfoStr = localStorage.getItem("userInfo");
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    const fetchBookings = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get("/api/bookings/my-bookings", config);
        setBookings(data.map((b: any) => ({ ...b, id: b._id, carName: b.car.name })));
      } catch (error) {
        toast.error("Failed to load bookings");
      }
    };
    fetchBookings();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
  <div className="container mx-auto px-4 py-10">
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      {/* Sidebar */}
      <div className="premium-card p-6" style={{ transform: "none" }}>
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl gradient-primary text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/25">
            {userInfo?.name?.substring(0,2).toUpperCase() || "US"}
          </div>
          <h3 className="font-heading text-lg font-bold text-card-foreground">{userInfo?.name || "User"}</h3>
          <p className="text-sm text-muted-foreground">{userInfo?.email || "Email"}</p>
          <span className="mt-2 badge-info">Member</span>
        </div>
        <nav className="space-y-1">
          {[
            { icon: CalendarDays, label: "My Bookings", active: true },
            { icon: Heart, label: "Favorites", active: false },
            { icon: Settings, label: "Settings", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                item.active ? "bg-primary/10 text-primary shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
          <div className="my-2 h-px bg-border" />
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </nav>
      </div>

      {/* Content */}
      <div>
        <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">My Bookings</h1>
        <p className="mb-8 text-muted-foreground">Manage and track all your car rentals</p>

        {/* Stats mini cards */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          {[
            { label: "Total Bookings", value: bookings.length.toString(), color: "text-primary" },
            { label: "Active", value: bookings.filter(b => b.status === "Pending" || b.status === "Confirmed").length.toString(), color: "text-success" },
            { label: "Spent", value: `$${bookings.reduce((acc, curr) => acc + curr.totalPrice, 0)}`, color: "text-accent" },
          ].map(s => (
            <div key={s.label} className="stat-card text-center">
              <p className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="premium-table">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Booking ID</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Car</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pickup</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Return</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border/50 transition-colors last:border-0 hover:bg-secondary/20">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{b.id.substring(0, 8)}</td>
                  <td className="px-5 py-4 font-semibold text-card-foreground">{b.carName}</td>
                  <td className="px-5 py-4 text-muted-foreground">{new Date(b.pickupDate).toLocaleDateString()}</td>
                  <td className="px-5 py-4 text-muted-foreground">{new Date(b.returnDate).toLocaleDateString()}</td>
                  <td className="px-5 py-4 font-bold text-foreground">${b.totalPrice}</td>
                  <td className="px-5 py-4">
                    <span className={statusBadge[b.status] || "badge-info"}>{b.status}</span>
                  </td>
                  <td className="px-5 py-4">
                    {b.status === "Confirmed" || b.status === "Pending" ? (
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 hover:border-destructive/30">Cancel</Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </div>
  );
};

export default UserDashboard;
