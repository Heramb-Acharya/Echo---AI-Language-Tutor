import { useGetMission, useStartCall } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useParams, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, Clock, Trophy, BookA, Sparkles, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useGetProfile } from "@workspace/api-client-react";

export default function MissionDetail() {
  const { missionId } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { data: mission, isLoading } = useGetMission(missionId || "");
  const { data: profile } = useGetProfile();
  const startCallMutation = useStartCall();

  const [phoneNumber, setPhoneNumber] = useState(profile?.phoneNumber || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleStartCall = () => {
    if (!phoneNumber) {
      setIsDialogOpen(true);
      return;
    }
    
    startCallMutation.mutate({
      data: {
        missionId: missionId!,
        phoneNumber: phoneNumber,
        vapiAssistantId: profile?.vapiAssistantId || "default" // backend uses default if empty
      }
    }, {
      onSuccess: (data) => {
        setLocation(`/calls/${data.id}/active`);
      },
      onError: (err: any) => {
        toast({ title: "Could not start call", description: err.message, variant: "destructive" });
      }
    });
  };

  const submitPhoneAndStart = () => {
    setIsDialogOpen(false);
    handleStartCall();
  };

  if (isLoading || !mission) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header Hero */}
        <div className="glass-card rounded-3xl p-8 relative overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent -z-10" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-primary mb-4">
            Mission {mission.orderIndex}
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">{mission.title}</h1>
          <p className="text-lg text-white/80 font-medium max-w-xl">{mission.description}</p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-xl border border-white/5">
              <Clock className="w-5 h-5 text-secondary" />
              <span className="font-bold text-white">{mission.durationMinutes} min</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-xl border border-white/5">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="font-bold text-white">Up to {mission.xpReward} XP</span>
            </div>
          </div>
        </div>

        {/* Scenario Context */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> The Scenario
          </h2>
          <Card className="glass-card rounded-2xl border-white/10 bg-white/5">
            <CardContent className="p-6">
              <p className="text-white/90 leading-relaxed text-lg">{mission.scenario}</p>
            </CardContent>
          </Card>
        </div>

        {/* Vocabulary Preview */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BookA className="w-5 h-5 text-accent" /> Key Vocabulary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mission.vocabulary.map((vocab, i) => (
              <Card key={i} className="glass-card bg-black/20 border-white/5 hover:bg-white/5 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-primary">{vocab.word}</h3>
                    <span className="text-xs font-mono text-muted-foreground bg-black/40 px-2 py-1 rounded">{vocab.pronunciation}</span>
                  </div>
                  <p className="text-white/80 font-medium mb-2">{vocab.translation}</p>
                  <p className="text-sm text-muted-foreground italic">"{vocab.example}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="sticky bottom-4 md:static pt-8 mt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 bg-background md:bg-transparent p-4 md:p-0 rounded-2xl">
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> 
            You will receive an actual phone call to practice this.
          </div>
          
          <Button 
            size="lg" 
            className="w-full md:w-auto h-14 px-8 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 animate-pulse-glow"
            onClick={handleStartCall}
            disabled={startCallMutation.isPending}
          >
            <Phone className="w-5 h-5 mr-2" />
            {startCallMutation.isPending ? "Connecting..." : "Start Call"}
          </Button>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="glass-card border-white/10 sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black">Verify Phone Number</DialogTitle>
            <DialogDescription className="text-muted-foreground text-base">
              Where should we call you for this mission? Include country code (e.g. +91).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input 
                id="phone" 
                placeholder="+91 98765 43210" 
                value={phoneNumber}
                onChange={e => setPhoneNumber(e.target.value)}
                className="bg-black/40 border-white/10 h-12 text-lg"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsDialogOpen(false)} className="rounded-xl">Cancel</Button>
            <Button onClick={submitPhoneAndStart} className="rounded-xl font-bold">Call Me Now</Button>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
