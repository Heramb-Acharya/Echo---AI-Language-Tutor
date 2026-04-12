import { useGetCourseRoadmap, useGetCourses } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { motion } from "framer-motion";
import { useParams, Link } from "wouter";
import { Lock, Star, Play } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function CourseRoadmap() {
  const { courseId } = useParams();
  
  const { data: missions, isLoading } = useGetCourseRoadmap(courseId || "");
  const { data: courses } = useGetCourses();
  
  const course = courses?.find(c => c.id === courseId);

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-12 pb-20">
        
        {/* Header */}
        <div className="text-center space-y-4">
          {course ? (
            <>
              <div className="w-24 h-24 mx-auto bg-white/5 rounded-3xl flex items-center justify-center text-5xl mb-6 shadow-xl border border-white/10">
                {course.coverEmoji}
              </div>
              <h1 className="text-3xl font-black tracking-tight">{course.title}</h1>
              <p className="text-muted-foreground font-medium">{course.description}</p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Skeleton className="w-24 h-24 rounded-3xl" />
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-96" />
            </div>
          )}
        </div>

        {/* Roadmap SVG/Nodes */}
        <div className="relative py-10 flex flex-col items-center">
          {/* A simple vertical dotted line for the path */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-4 border-dashed border-white/10 z-0" />

          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="my-8 relative z-10">
                <Skeleton className="w-20 h-20 rounded-full" />
              </div>
            ))
          ) : missions?.map((mission, index) => {
            const isLeft = index % 2 === 0;
            const isLocked = mission.status === "locked";
            const isCompleted = mission.status === "completed";
            const isAvailable = mission.status === "available";
            
            // Positioning zig-zag
            const transformClass = isLeft ? "-translate-x-12 md:-translate-x-20" : "translate-x-12 md:translate-x-20";

            let bgColor = "bg-muted text-muted-foreground";
            let borderColor = "border-white/5";
            let glow = "";
            let Icon = Lock;

            if (isCompleted) {
              bgColor = "bg-primary text-primary-foreground";
              borderColor = "border-primary/50";
              Icon = Star;
            } else if (isAvailable) {
              bgColor = "bg-background text-white";
              borderColor = "border-primary border-4";
              glow = "shadow-[0_0_30px_rgba(34,197,94,0.4)]";
              Icon = Play;
            }

            const NodeContent = (
              <motion.div 
                whileHover={!isLocked ? { scale: 1.1 } : {}}
                whileTap={!isLocked ? { scale: 0.95 } : {}}
                className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center ${bgColor} ${borderColor} border-2 z-10 transition-all ${glow} cursor-${isLocked ? 'not-allowed' : 'pointer'}`}
              >
                <Icon className={`w-8 h-8 ${isAvailable ? 'text-primary ml-1' : ''}`} />
                {isAvailable && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                  </span>
                )}
              </motion.div>
            );

            return (
              <div key={mission.id} className={`my-8 relative flex w-full ${isLeft ? 'justify-end pr-[50%]' : 'justify-start pl-[50%]'}`}>
                <div className={`absolute w-full top-1/2 -translate-y-1/2 flex flex-col ${isLeft ? 'items-end pr-32 md:pr-40 text-right' : 'items-start pl-32 md:pl-40 text-left'}`}>
                  <h3 className={`font-bold text-lg ${isLocked ? 'text-muted-foreground' : 'text-white'}`}>{mission.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[200px] line-clamp-2">{mission.description}</p>
                  <Badge variant="outline" className="mt-2 bg-white/5 border-white/10 text-accent font-bold">
                    {mission.xpReward} XP
                  </Badge>
                </div>
                
                <div className={transformClass}>
                  {isLocked ? NodeContent : (
                    <Link href={`/missions/${mission.id}`}>
                      {NodeContent}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </AppLayout>
  );
}
