import { useGetProfile, useUpdateProfile, useGetAchievements, useGetStreak } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { User, Trophy, Flame, Phone, Key, Languages, Award } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth.tsx";

const languages = ["English", "Hindi", "Tamil", "Marathi"];

const profileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters"),
  phoneNumber: z.string().optional(),
  knownLanguage: z.string().min(1),
  targetLanguage: z.string().min(1),
  vapiAssistantId: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function Profile() {
  const { logout } = useAuth();
  const { data: profile, isLoading } = useGetProfile();
  const { data: achievements } = useGetAchievements();
  const { data: streak } = useGetStreak();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: "",
      phoneNumber: "",
      knownLanguage: "English",
      targetLanguage: "Hindi",
      vapiAssistantId: "",
    }
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        displayName: profile.displayName || "",
        phoneNumber: profile.phoneNumber || "",
        knownLanguage: profile.knownLanguage || "English",
        targetLanguage: profile.targetLanguage || "Hindi",
        vapiAssistantId: profile.vapiAssistantId || "",
      });
    }
  }, [profile]);

  const onSubmit = (data: ProfileForm) => {
    updateProfile.mutate({ data }, {
      onSuccess: () => toast({ title: "Profile updated!" }),
      onError: () => toast({ title: "Failed to update profile", variant: "destructive" }),
    });
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto space-y-6">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </AppLayout>
    );
  }

  const unlockedAchievements = achievements?.filter(a => a.isUnlocked) || [];

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <h1 className="text-3xl font-black">Profile</h1>
          <Button variant="ghost" onClick={logout} className="text-destructive hover:text-destructive" data-testid="button-logout">
            Logout
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="grid grid-cols-3 gap-4">
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-4 text-center">
                <Trophy className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                <p className="text-2xl font-black text-yellow-400">{profile?.totalXp || 0}</p>
                <p className="text-xs text-muted-foreground">Total XP</p>
              </CardContent>
            </Card>
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-4 text-center">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                <p className="text-2xl font-black text-orange-400">{streak?.currentStreak || 0}</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-4 text-center">
                <Award className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <p className="text-2xl font-black text-purple-400">{unlockedAchievements.length}</p>
                <p className="text-xs text-muted-foreground">Achievements</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Edit Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card rounded-2xl border-white/10">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Personal Info
              </h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="displayName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Display Name</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-white/5 border-white/10" data-testid="input-display-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5" /> Phone Number (for calls)
                        </FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="+91 9876543210" className="bg-white/5 border-white/10" data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="knownLanguage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-1.5"><Languages className="w-3.5 h-3.5" /> Known Language</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white/5 border-white/10" data-testid="select-known-language">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {languages.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="targetLanguage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target Language</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white/5 border-white/10" data-testid="select-target-language">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {languages.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="vapiAssistantId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <Key className="w-3.5 h-3.5" /> Vapi Assistant ID
                        </FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter your Vapi assistant ID" className="bg-white/5 border-white/10 font-mono text-sm" data-testid="input-vapi-id" />
                        </FormControl>
                        <p className="text-xs text-muted-foreground mt-1">Find this in your Vapi dashboard under Assistants</p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11 rounded-xl"
                    disabled={updateProfile.isPending}
                    data-testid="button-save-profile"
                  >
                    {updateProfile.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" /> Achievements
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {achievements.map((a, i) => (
                    <motion.div
                      key={a.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.25 + i * 0.05 }}
                      className={`p-3 rounded-xl border text-center transition-all ${a.isUnlocked ? "bg-yellow-400/10 border-yellow-400/30" : "bg-white/2 border-white/5 opacity-40"}`}
                      data-testid={`achievement-${a.id}`}
                    >
                      <div className="text-2xl mb-1">{a.icon}</div>
                      <p className="text-xs font-bold">{a.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{a.description}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
