import { Link, useNavigate } from "react-router-dom";
import { Car, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import heroCar from "@/assets/hero-car.jpg";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      setLoading(true);
      const { data } = await axios.post("/api/auth/signup", { name, email, password });
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success("Account created successfully");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: Form */}
      <div className="flex flex-1 items-center justify-center bg-background px-4">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl gradient-accent shadow-xl shadow-accent/25">
              <Car className="h-8 w-8 text-accent-foreground" />
            </div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Create Account</h1>
            <p className="mt-2 text-muted-foreground">Start renting premium cars today</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <Label className="mb-1.5 text-sm font-medium">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Rahul Sharma" className="premium-input pl-10" value={name} onChange={(e) => setName(e.target.value)} disabled={loading} />
              </div>
            </div>
            <div>
              <Label className="mb-1.5 text-sm font-medium">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="email" placeholder="you@example.com" className="premium-input pl-10" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
              </div>
            </div>
            <div>
              <Label className="mb-1.5 text-sm font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="password" placeholder="••••••••" className="premium-input pl-10" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
              </div>
            </div>
            <div>
              <Label className="mb-1.5 text-sm font-medium">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="password" placeholder="••••••••" className="premium-input pl-10" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading} />
              </div>
            </div>
            <Button variant="accent" className="w-full gap-2" size="lg" disabled={loading} type="submit">
              {loading ? "Creating..." : "Create Account"} <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">Sign In</Link>
        </p>
      </div>
    </div>

    {/* Right: Image */}
    <div className="relative hidden w-1/2 lg:block">
      <img src={heroCar} alt="Luxury car" className="absolute inset-0 h-full w-full object-cover" />
      <div className="gradient-hero absolute inset-0" />
      <div className="absolute bottom-12 left-12 right-12 z-10">
        <h2 className="mb-3 font-heading text-4xl font-bold text-primary-foreground">Join the Ride</h2>
        <p className="text-lg text-primary-foreground/70">10,000+ drivers already trust DriveEase for their journeys.</p>
      </div>
      </div>
    </div>
  );
};

export default Signup;
