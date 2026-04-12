import { useGetDashboardStats, useGetMyCourses } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Trophy, Phone, Target, ArrowRight, Play, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: courses, isLoading: coursesLoading } = useGetMyCourses();

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight mb-2">Welcome Back! 🚀</h1>
          <p className="text-muted-foreground font-medium">Ready to continue your language journey?</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Trophy} label="Total XP" value={statsLoading ? null : stats?.totalXp} color="text-primary" bg="bg-primary/10" />
          <StatCard icon={Flame} label="Day Streak" value={statsLoading ? null : stats?.currentStreak} color="text-secondary" bg="bg-secondary/10" />
          <StatCard icon={Phone} label="Total Calls" value={statsLoading ? null : stats?.totalCalls} color="text-accent" bg="bg-accent/10" />
          <StatCard icon={Target} label="Completed" value={statsLoading ? null : stats?.completedMissions} color="text-blue-500" bg="bg-blue-500/10" />
        </div>

        {/* Active Courses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Active Courses</h2>
            <Link href="/courses" className="text-primary text-sm font-bold hover:underline flex items-center">
              Browse all <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coursesLoading ? (
              <>
                <Skeleton className="h-40 rounded-2xl" />
                <Skeleton className="h-40 rounded-2xl" />
              </>
            ) : courses && courses.length > 0 ? (
              courses.map((uc) => (
                <motion.div key={uc.id} whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Link href={`/courses/${uc.courseId}/roadmap`}>
                    <Card className="glass-card rounded-2xl cursor-pointer border-white/10 hover:border-primary/50 transition-colors h-full">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="text-4xl mb-2 block">{uc.course.coverEmoji}</span>
                            <h3 className="font-bold text-lg">{uc.course.title}</h3>
                            <p className="text-sm text-muted-foreground">{uc.course.fromLanguage} to {uc.course.toLanguage}</p>
                          </div>
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                            <Play className="w-5 h-5 ml-1" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-medium">
                            <span className="text-white/80">Progress</span>
                            <span className="text-primary">{Math.round((uc.completedMissions / uc.totalMissions) * 100)}%</span>
                          </div>
                          <Progress value={(uc.completedMissions / uc.totalMissions) * 100} className="h-2 bg-black/40" />
                          <p className="text-xs text-muted-foreground mt-2">{uc.completedMissions} of {uc.totalMissions} missions completed</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full glass-card rounded-2xl p-8 text-center border border-dashed border-white/20">
                <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold mb-2">No active courses yet</h3>
                <p className="text-muted-foreground mb-6">Start your journey by enrolling in a language course.</p>
                <Button asChild className="rounded-xl font-bold">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Level & Next Milestone */}
        {stats && (
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-black shadow-lg shadow-primary/20 text-white">
                  {stats.level}
                </div>
                <div>
                  <h3 className="text-xl font-bold">Level {stats.level}</h3>
                  <p className="text-muted-foreground">Keep practicing to reach the next level!</p>
                </div>
              </div>
              <div className="w-full md:w-1/3">
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-primary">{stats.totalXp} XP</span>
                  <span className="text-muted-foreground">{stats.nextLevelXp} XP</span>
                </div>
                <Progress value={(stats.totalXp / stats.nextLevelXp) * 100} className="h-3 bg-black/40" />
              </div>
            </div>
          </div>
        )}

      </div>
    </AppLayout>
  );
}

function StatCard({ icon: Icon, label, value, color, bg }: any) {
  return (
    <Card className="glass-card border-none shadow-none rounded-2xl overflow-hidden relative group">
      <div className={`absolute inset-0 bg-gradient-to-br ${bg.replace('/10', '/5')} opacity-0 group-hover:opacity-100 transition-opacity`} />
      <CardContent className="p-5 flex flex-col items-center justify-center text-center relative z-10">
        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        {value === null ? (
          <Skeleton className="h-8 w-16 mb-1" />
        ) : (
          <p className="text-2xl font-black text-white tracking-tight leading-none mb-1">{value}</p>
        )}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</p>
      </CardContent>
    </Card>
  );
}
