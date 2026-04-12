import { useGetCourses, useGetMyCourses, useEnrollCourse } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/app-layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, BarChart, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Courses() {
  const { data: allCourses, isLoading: loadingAll } = useGetCourses();
  const { data: myCourses, isLoading: loadingMy } = useGetMyCourses();
  const enrollMutation = useEnrollCourse();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const enrolledCourseIds = new Set(myCourses?.map(c => c.courseId) || []);

  const handleEnroll = (courseId: string) => {
    enrollMutation.mutate({ courseId }, {
      onSuccess: () => {
        toast({ title: "Enrolled successfully!", description: "You can now start learning." });
        setLocation(`/courses/${courseId}/roadmap`);
      },
      onError: (err: any) => {
        toast({ title: "Enrollment failed", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight mb-2">Language Courses</h1>
          <p className="text-muted-foreground font-medium">Select a course to start improving your spoken fluency.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loadingAll || loadingMy ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))
          ) : allCourses?.map((course) => {
            const isEnrolled = enrolledCourseIds.has(course.id);
            
            return (
              <motion.div key={course.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <Card className="glass-card rounded-2xl h-full flex flex-col border-white/10 overflow-hidden relative">
                  {isEnrolled && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-primary text-primary-foreground font-bold border-none px-3 py-1">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Enrolled
                      </Badge>
                    </div>
                  )}
                  
                  <div className="h-32 bg-white/5 flex items-center justify-center text-6xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-0" />
                    <span className="relative z-10 drop-shadow-2xl">{course.coverEmoji}</span>
                  </div>
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-2 text-white">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs font-semibold text-white/60 mb-6">
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4 text-primary" />
                        {course.totalMissions} Missions
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-secondary" />
                        {course.estimatedHours}h
                      </div>
                      <div className="flex items-center gap-1">
                        <BarChart className="w-4 h-4 text-accent" />
                        {course.difficulty}
                      </div>
                    </div>
                    
                    {isEnrolled ? (
                      <Button asChild className="w-full font-bold rounded-xl h-12 bg-white/10 hover:bg-white/20 text-white border-none">
                        <Link href={`/courses/${course.id}/roadmap`}>
                          Continue Journey <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleEnroll(course.id)} 
                        disabled={enrollMutation.isPending}
                        className="w-full font-bold rounded-xl h-12"
                      >
                        {enrollMutation.isPending ? "Enrolling..." : "Enroll Now"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
