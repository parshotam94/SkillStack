"use client";

import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BookOpen, FileText, Database, Users } from "lucide-react";

export default function AdminOverview() {
  const { blogs, notes, questions } = useSkillStackStore();

  const stats = [
    { name: "Total Blogs", value: blogs.length, icon: BookOpen, color: "text-blue-600" },
    { name: "Notes Published", value: notes.length, icon: FileText, color: "text-accent" },
    { name: "Questions Designed", value: questions.length, icon: Database, color: "text-primary" },
    { name: "Active Learners", value: "1,248", icon: Users, color: "text-green-600" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your content and curriculum.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
              <CardDescription className="font-medium">{stat.name}</CardDescription>
              <CardTitle className="text-3xl font-headline">{stat.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Recent Content</CardTitle>
            <CardDescription>Latest items added to the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {blogs.slice(0, 3).map((blog) => (
                <div key={blog.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-transparent hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm line-clamp-1">{blog.title}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Blog • {new Date(blog.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
              {notes.slice(0, 2).map((note) => (
                <div key={note.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-transparent hover:border-accent/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm line-clamp-1">{note.title}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Note • {new Date(note.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Platform Activity</CardTitle>
            <CardDescription>Engagement metrics for the past 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center h-48 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground italic">Activity analytics visualization would be here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
