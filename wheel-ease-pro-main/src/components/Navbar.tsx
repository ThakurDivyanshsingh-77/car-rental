import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Car, Menu, X, Sparkles, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const userInfoStr = localStorage.getItem("userInfo");
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/cars", label: "Cars" },
    { to: "/dashboard", label: "Dashboard" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-navbar sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5 font-heading text-xl font-bold text-foreground">
          <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl shadow-md shadow-primary/20">
            <Car className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="tracking-tight">DriveEase</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-0.5 rounded-full bg-secondary/60 p-1 md:flex">
          {(!userInfo || userInfo.role !== "admin") && links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                isActive(l.to)
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {userInfo ? (
             <Button variant="outline" size="sm" onClick={handleLogout} className="text-destructive hover:bg-destructive/10">
               <LogOut className="h-4 w-4 mr-2" /> Logout
             </Button>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Log In</Button>
              </Link>
              <Link to="/signup">
                <Button variant="premium" size="sm" className="gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-secondary md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="animate-fade-in border-t border-border/50 bg-card/95 p-4 backdrop-blur-xl md:hidden">
          {(!userInfo || userInfo.role !== "admin") && links.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-4 flex gap-2">
            {userInfo ? (
              <Button variant="outline" className="w-full text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive" size="sm" onClick={() => { handleLogout(); setOpen(false); }}>
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            ) : (
              <>
                <Link to="/login" className="flex-1" onClick={() => setOpen(false)}><Button variant="outline" className="w-full" size="sm">Log In</Button></Link>
                <Link to="/signup" className="flex-1" onClick={() => setOpen(false)}><Button variant="premium" className="w-full" size="sm">Sign Up</Button></Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
