import { useGetCallSession } from "@workspace/api-client-react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Phone, PhoneOff, Clock, Radio, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const statusConfig = {
  initiating: { label: "Initiating Call...", color: "text-yellow-400", bg: "bg-yellow-400/10", icon: Radio, animate: true },
  ringing: { label: "Ringing...", color: "text-blue-400", bg: "bg-blue-400/10", icon: Phone, animate: true },
  active: { label: "Call Active", color: "text-green-400", bg: "bg-green-400/10", icon: Phone, animate: true },
  completed: { label: "Call Completed!", color: "text-primary", bg: "bg-primary/10", icon: CheckCircle, animate: false },
  failed: { label: "Call Failed", color: "text-destructive", bg: "bg-destructive/10", icon: XCircle, animate: false },
};

function WaveformBar({ delay }: { delay: number }) {
  return (
    <motion.div
      className="w-1.5 bg-primary rounded-full"
      animate={{ height: ["12px", "40px", "12px"] }}
      transition={{ duration: 0.8, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export default function ActiveCall() {
  const { callId } = useParams();
  const [, setLocation] = useLocation();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [shouldPoll, setShouldPoll] = useState(true);

  const { data: session } = useGetCallSession(callId || "", {
    query: {
      queryKey: [`/api/calls/${callId}`],
      enabled: !!callId && shouldPoll,
      refetchInterval: shouldPoll ? 3000 : false,
    }
  });

  useEffect(() => {
    if (session?.status === "completed" || session?.status === "failed") {
      setShouldPoll(false);
    }
  }, [session?.status]);

  useEffect(() => {
    if (session?.status !== "active") return;
    const interval = setInterval(() => setElapsedSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, [session?.status]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const status = session?.status || "initiating";
  const cfg = statusConfig[status as keyof typeof statusConfig] || statusConfig.initiating;
  const Icon = cfg.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      {/* Background radial glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center text-center max-w-md w-full"
      >
        {/* Mission title */}
        <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest mb-8">
          {session?.missionTitle || "Mission Call"}
        </p>

        {/* Main call circle */}
        <div className="relative mb-8">
          {cfg.animate && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/10"
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/5"
                animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </>
          )}
          <div className={`relative w-32 h-32 rounded-full ${cfg.bg} flex items-center justify-center border-2 border-white/10`}>
            <Icon className={`w-12 h-12 ${cfg.color}`} />
          </div>
        </div>

        {/* Status */}
        <motion.h2
          key={status}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-2xl font-black mb-2 ${cfg.color}`}
        >
          {cfg.label}
        </motion.h2>

        {/* Timer */}
        {status === "active" && (
          <div className="flex items-center gap-2 text-muted-foreground mb-8">
            <Clock className="w-4 h-4" />
            <span className="font-mono text-lg font-bold">{formatTime(elapsedSeconds)}</span>
          </div>
        )}

        {/* Waveform */}
        {status === "active" && (
          <div className="flex items-end gap-1 h-12 mb-10">
            {[0, 0.1, 0.2, 0.3, 0.4, 0.3, 0.2, 0.1, 0].map((delay, i) => (
              <WaveformBar key={i} delay={delay} />
            ))}
          </div>
        )}

        {/* Instructions */}
        {(status === "initiating" || status === "ringing") && (
          <p className="text-muted-foreground text-sm mb-10 leading-relaxed">
            Your phone will ring shortly. Pick up and the AI tutor will guide you through the mission scenario.
          </p>
        )}

        {/* Completed/Failed actions */}
        <AnimatePresence>
          {status === "completed" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 w-full"
            >
              <p className="text-muted-foreground text-sm mb-4">Great work! Your session has been recorded.</p>
              <Button
                onClick={() => setLocation(`/calls/${callId}/review`)}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg h-12 rounded-xl"
                data-testid="button-view-review"
              >
                View My Results
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLocation("/dashboard")}
                className="w-full text-muted-foreground"
                data-testid="button-back-dashboard"
              >
                Back to Dashboard
              </Button>
            </motion.div>
          )}

          {status === "failed" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 w-full"
            >
              <p className="text-muted-foreground text-sm mb-4">The call could not be connected. Please check your phone number and Vapi configuration.</p>
              <Button
                onClick={() => setLocation("/dashboard")}
                className="w-full bg-destructive hover:bg-destructive/90 text-white font-bold h-12 rounded-xl"
                data-testid="button-back-after-failure"
              >
                Back to Dashboard
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
