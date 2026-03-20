"use client";

import { useState } from "react";
import { useSkillStackStore } from "@/hooks/use-skillstack-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Image as ImageIcon, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function AdminBlogs() {
  const { blogs, addBlog, deleteBlog } = useSkillStackStore();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageHint, setImageHint] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAddBlog = () => {
    if (!title || !content) {
      toast({ title: "Validation Error", description: "Title and content are required.", variant: "destructive" });
      return;
    }
    addBlog({
      title,
      content,
      author: "Admin",
      imageUrl: imageHint ? `https://picsum.photos/seed/${imageHint}/600/400` : undefined,
    });
    setTitle("");
    setContent("");
    setImageHint("");
    setIsAdding(false);
    toast({ title: "Success", description: "Blog post published successfully." });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-slate-900">Manage Blogs</h1>
          <p className="text-muted-foreground mt-1">Publish expert articles and technical deep-dives.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="gap-2">
          <Plus className="w-4 h-4" />
          {isAdding ? "Cancel" : "New Post"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-none shadow-lg bg-card animate-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle className="font-headline">Create New Blog Post</CardTitle>
            <CardDescription>Fill in the details below to publish a new article.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter a compelling title..." />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Content (Markdown supported)</label>
              <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your content here..." className="min-h-[200px]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Image Seed (Optional)</label>
              <div className="flex gap-2">
                <Input value={imageHint} onChange={(e) => setImageHint(e.target.value)} placeholder="e.g. 'coding', 'office', 'nature'..." />
                <div className="bg-muted px-3 flex items-center rounded border">
                  <ImageIcon className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground italic">Uses Picsum for placeholder images based on your seed.</p>
            </div>
            <Button onClick={handleAddBlog} className="w-full h-12 text-lg font-headline font-semibold">Publish Post</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search existing blogs..." className="pl-10" />
        </div>
        
        {blogs.map((blog) => (
          <Card key={blog.id} className="border-none shadow-sm overflow-hidden group">
            <div className="flex flex-col md:flex-row h-full">
              {blog.imageUrl && (
                <div className="md:w-48 h-32 md:h-auto overflow-hidden">
                  <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-headline font-bold text-slate-800 line-clamp-1">{blog.title}</h3>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => deleteBlog(blog.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{blog.content}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                    By {blog.author}
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
