import { useGetLeaderboard } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Flame, Crown, Medal } from "lucide-react";

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-slate-300" />;
  if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
  return <span className="text-sm font-bold text-muted-foreground w-5 text-center">#{rank}</span>;
}

export default function Leaderboard() {
  const { data: board, isLoading } = useGetLeaderboard();

  const top3 = board?.slice(0, 3) || [];
  const rest = board?.slice(3) || [];

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black mb-1">Leaderboard</h1>
          <p className="text-muted-foreground">Top learners ranked by XP earned</p>
        </motion.div>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-16 rounded-2xl" />)}
          </div>
        ) : (
          <>
            {/* Top 3 podium */}
            {top3.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-3 gap-3 mb-6"
              >
                {[top3[1], top3[0], top3[2]].map((entry, idx) => {
                  if (!entry) return <div key={idx} />;
                  const isFirst = entry.rank === 1;
                  return (
                    <motion.div
                      key={entry.userId}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.1 }}
                      className={`relative flex flex-col items-center p-4 rounded-2xl border text-center ${isFirst ? "bg-yellow-400/10 border-yellow-400/30 -mt-4" : "bg-white/5 border-white/10"} ${entry.isCurrentUser ? "ring-2 ring-primary" : ""}`}
                      data-testid={`leaderboard-top-${entry.rank}`}
                    >
                      <RankBadge rank={entry.rank} />
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg mt-2 mb-1 ${isFirst ? "bg-yellow-400/20 text-yellow-400" : "bg-white/10 text-foreground"}`}>
                        {entry.displayName[0]?.toUpperCase()}
                      </div>
                      <p className="font-bold text-sm truncate w-full">{entry.displayName}</p>
                      <p className={`text-xs font-black mt-1 ${isFirst ? "text-yellow-400" : "text-primary"}`}>{entry.totalXp} XP</p>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* Rest of leaderboard */}
            <div className="space-y-2">
              {rest.map((entry, i) => (
                <motion.div
                  key={entry.userId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.03 }}
                  data-testid={`leaderboard-entry-${entry.userId}`}
                >
                  <Card className={`glass-card rounded-xl border-white/10 ${entry.isCurrentUser ? "border-primary/50 bg-primary/5" : ""}`}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-8 flex justify-center">
                        <RankBadge rank={entry.rank} />
                      </div>

                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm ${entry.isCurrentUser ? "bg-primary/20 text-primary" : "bg-white/10"}`}>
                        {entry.displayName[0]?.toUpperCase()}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bold truncate">
                          {entry.displayName}
                          {entry.isCurrentUser && <span className="ml-2 text-xs text-primary font-medium">(You)</span>}
                        </p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Flame className="w-3 h-3 text-orange-400" />{entry.currentStreak}d
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-black text-primary">{entry.totalXp}</p>
                        <p className="text-xs text-muted-foreground">XP</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {board && board.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <Trophy className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p className="font-medium">No players yet</p>
                  <p className="text-sm mt-1">Be the first to earn XP!</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
