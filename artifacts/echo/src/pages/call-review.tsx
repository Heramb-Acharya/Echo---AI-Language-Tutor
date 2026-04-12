import { useGetCallReview } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Clock, Star, MessageSquare, Sparkles, ArrowRight, Bot, User } from "lucide-react";

function ScoreRing({ score }: { score: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f97316" : "#a855f7";

  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="144" height="144">
        <circle cx="72" cy="72" r={r} stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="none" />
        <motion.circle
          cx="72" cy="72" r={r}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl font-black"
          style={{ color }}
        >
          {score}
        </motion.div>
        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Score</div>
      </div>
    </div>
  );
}

export default function CallReview() {
  const { callId } = useParams();
  const { data: review, isLoading } = useGetCallReview(callId || "", {
    query: { enabled: !!callId, queryKey: ["call-review", callId] }
  });

  if (isLoading) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto space-y-6">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </AppLayout>
    );
  }

  if (!review) {
    return (
      <AppLayout>
        <div className="text-center py-20 text-muted-foreground">Review not found</div>
      </AppLayout>
    );
  }

  const minutes = Math.floor(review.durationSeconds / 60);
  const seconds = review.durationSeconds % 60;
  const grade = review.score >= 90 ? "Outstanding!" : review.score >= 75 ? "Great Work!" : review.score >= 60 ? "Good Effort!" : "Keep Practicing!";

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest mb-1">Post-Call Review</p>
          <h1 className="text-3xl font-black">{review.missionTitle}</h1>
        </motion.div>

        {/* Score + Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card rounded-2xl border-white/10 overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <ScoreRing score={Math.round(review.score)} />
                <div className="flex-1 space-y-4">
                  <div>
                    <h2 className="text-2xl font-black text-primary">{grade}</h2>
                    <p className="text-muted-foreground text-sm mt-1">{review.feedback}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">XP Earned</p>
                        <p className="font-black text-yellow-400">+{review.xpEarned}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-400/10 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="font-black text-blue-400">{minutes}m {seconds}s</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Vocabulary Used */}
        {review.vocabularyUsed.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-lg">Vocabulary Used</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {review.vocabularyUsed.map((word, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                      {word}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Transcript */}
        {review.transcript.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card rounded-2xl border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-purple-400" />
                  <h3 className="font-bold text-lg">Conversation Transcript</h3>
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                  {review.transcript.map((line, i) => (
                    <div key={i} className={`flex gap-3 ${line.role === "user" ? "flex-row-reverse" : ""}`}>
                      <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${line.role === "ai" ? "bg-purple-500/20" : "bg-primary/20"}`}>
                        {line.role === "ai" ? <Bot className="w-3.5 h-3.5 text-purple-400" /> : <User className="w-3.5 h-3.5 text-primary" />}
                      </div>
                      <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${line.role === "ai" ? "bg-white/5 text-foreground" : "bg-primary/20 text-primary-foreground"}`}>
                        {line.content}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex gap-3">
          <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-xl" data-testid="button-go-dashboard">
            <Link href="/dashboard">Back to Dashboard <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 border-white/10 h-12 rounded-xl" data-testid="button-go-courses">
            <Link href="/courses">More Courses</Link>
          </Button>
        </motion.div>
      </div>
    </AppLayout>
  );
}
