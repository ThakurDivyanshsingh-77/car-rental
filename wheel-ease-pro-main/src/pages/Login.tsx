import { Link, useNavigate } from "react-router-dom";
import { Car, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import heroCar from "@/assets/hero-car.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      setLoading(true);
      const { data } = await axios.post("/api/auth/login", { email, password });
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success("Login successful");
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: Image */}
      <div className="relative hidden w-1/2 lg:block">
        <img src={heroCar} alt="Luxury car" className="absolute inset-0 h-full w-full object-cover" />
        <div className="gradient-hero absolute inset-0" />
        <div className="absolute bottom-12 left-12 right-12 z-10">
          <h2 className="mb-3 font-heading text-4xl font-bold text-primary-foreground">Start Your Journey</h2>
          <p className="text-lg text-primary-foreground/70">Premium cars, unbeatable prices, unforgettable experiences.</p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex flex-1 items-center justify-center bg-background px-4">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-xl shadow-primary/25">
              <Car className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="mt-2 text-muted-foreground">Sign in to your DriveEase account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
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
            <div className="text-right">
              <Link to="#" className="text-xs font-medium text-primary hover:underline">Forgot Password?</Link>
            </div>
            <Button variant="premium" className="w-full gap-2" size="lg" disabled={loading} type="submit">
              {loading ? "Signing In..." : "Sign In"} <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="my-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or continue with</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="lg" className="font-medium" type="button">Google</Button>
            <Button variant="outline" size="lg" className="font-medium" type="button">Apple</Button>
          </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-primary hover:underline">Sign Up</Link>
        </p>
      </div>
      </div>
    </div>
  );
};

export default Login;
