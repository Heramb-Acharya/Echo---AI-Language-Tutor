import { useState } from "react";
import { useLocation } from "wouter";
import { useLogin, useRegister } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth.tsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const LANGUAGES = [
  { value: "English", label: "English" },
  { value: "Hindi", label: "Hindi" },
  { value: "Tamil", label: "Tamil" },
  { value: "Marathi", label: "Marathi" },
];

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { setToken, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  if (isAuthenticated) {
    setLocation("/dashboard");
    return null;
  }

  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    email: "", password: "", displayName: "", phoneNumber: "", knownLanguage: "Hindi", targetLanguage: "English"
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ data: loginForm }, {
      onSuccess: (data) => {
        setToken(data.token);
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        setLocation("/dashboard");
      },
      onError: (err: any) => {
        toast({ title: "Login failed", description: err.message || "Invalid credentials", variant: "destructive" });
      }
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ data: registerForm }, {
      onSuccess: (data) => {
        setToken(data.token);
        toast({ title: "Account created!", description: "Welcome to Project ECHO." });
        setLocation("/dashboard");
      },
      onError: (err: any) => {
        toast({ title: "Registration failed", description: err.message || "Could not create account", variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-accent/20 via-background to-background -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-4 border border-primary/30">
            <Phone className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">Project ECHO</h1>
          <p className="text-muted-foreground text-sm font-medium mt-1 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-accent" /> Speak it into existence
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl shadow-primary/5">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-black/40 rounded-xl p-1">
              <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold">Login</TabsTrigger>
              <TabsTrigger value="register" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" placeholder="you@example.com" className="bg-black/20 border-white/10 h-12" required value={loginForm.email} onChange={e => setLoginForm(prev => ({...prev, email: e.target.value}))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input id="login-password" type="password" placeholder="••••••••" className="bg-black/20 border-white/10 h-12" required value={loginForm.password} onChange={e => setLoginForm(prev => ({...prev, password: e.target.value}))} />
                </div>
                <Button type="submit" className="w-full h-12 font-bold text-lg mt-6 rounded-xl" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-name">Display Name</Label>
                    <Input id="reg-name" placeholder="John Doe" className="bg-black/20 border-white/10 h-12" required value={registerForm.displayName} onChange={e => setRegisterForm(prev => ({...prev, displayName: e.target.value}))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-phone">Phone Number</Label>
                    <Input id="reg-phone" placeholder="+91..." className="bg-black/20 border-white/10 h-12" value={registerForm.phoneNumber} onChange={e => setRegisterForm(prev => ({...prev, phoneNumber: e.target.value}))} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-email">Email</Label>
                  <Input id="reg-email" type="email" placeholder="you@example.com" className="bg-black/20 border-white/10 h-12" required value={registerForm.email} onChange={e => setRegisterForm(prev => ({...prev, email: e.target.value}))} />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="reg-password">Password</Label>
                  <Input id="reg-password" type="password" placeholder="••••••••" className="bg-black/20 border-white/10 h-12" required value={registerForm.password} onChange={e => setRegisterForm(prev => ({...prev, password: e.target.value}))} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>I know</Label>
                    <Select value={registerForm.knownLanguage} onValueChange={(val) => setRegisterForm(prev => ({...prev, knownLanguage: val}))}>
                      <SelectTrigger className="bg-black/20 border-white/10 h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGES.map(lang => <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>I want to learn</Label>
                    <Select value={registerForm.targetLanguage} onValueChange={(val) => setRegisterForm(prev => ({...prev, targetLanguage: val}))}>
                      <SelectTrigger className="bg-black/20 border-white/10 h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGES.map(lang => <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 font-bold text-lg mt-6 rounded-xl" disabled={registerMutation.isPending}>
                  {registerMutation.isPending ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </motion.div>
    </div>
  );
}
