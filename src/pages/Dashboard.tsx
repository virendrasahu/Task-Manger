import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { CheckCircle2, Circle, LogOut, Plus, Sparkles, Trash2, Loader2, ListTodo } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  status: "pending" | "completed";
  created_at: string;
}

const titleSchema = z.string().trim().min(1, "Task can't be empty").max(200, "Keep it under 200 characters");

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth", { replace: true });
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error("Failed to load tasks");
    else setTasks((data ?? []) as Task[]);
    setLoading(false);
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = titleSchema.safeParse(newTitle);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    if (!user) return;
    setAdding(true);
    const { data, error } = await supabase
      .from("tasks")
      .insert({ title: parsed.data, user_id: user.id })
      .select()
      .single();
    setAdding(false);
    if (error) {
      toast.error("Couldn't add task");
      return;
    }
    setTasks((prev) => [data as Task, ...prev]);
    setNewTitle("");
  };

  const toggleTask = async (task: Task) => {
    const next = task.status === "pending" ? "completed" : "pending";
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, status: next } : t)));
    const { error } = await supabase.from("tasks").update({ status: next }).eq("id", task.id);
    if (error) {
      toast.error("Couldn't update task");
      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, status: task.status } : t)));
    }
  };

  const deleteTask = async (id: string) => {
    const prev = tasks;
    setTasks((p) => p.filter((t) => t.id !== id));
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      toast.error("Couldn't delete task");
      setTasks(prev);
    } else {
      toast.success("Task deleted");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth", { replace: true });
  };

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : t.status === filter
  );
  const completedCount = tasks.filter((t) => t.status === "completed").length;

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mesh">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/60 backdrop-blur-xl sticky top-0 z-10">
        <div className="container max-w-4xl flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">TaskFlow</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">{user.email}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-4xl py-10 px-4">
        {/* Greeting */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Your <span className="text-gradient">tasks</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            {tasks.length === 0
              ? "A clean slate — what's first on your list?"
              : `${completedCount} of ${tasks.length} done. Keep it going.`}
          </p>
        </div>

        {/* Add task */}
        <form onSubmit={addTask} className="mb-6 flex gap-2 animate-fade-in-up">
          <Input
            placeholder="What needs to get done?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="h-12 text-base bg-card shadow-sm border-border/60"
            maxLength={200}
          />
          <Button type="submit" variant="hero" size="lg" disabled={adding || !newTitle.trim()}>
            {adding ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Plus className="h-4 w-4" /><span className="hidden sm:inline">Add</span></>}
          </Button>
        </form>

        {/* Filters */}
        <div className="flex gap-2 mb-4">
          {(["all", "pending", "completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-smooth ${
                filter === f
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="space-y-2">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 bg-gradient-card rounded-2xl border border-dashed border-border/60">
              <ListTodo className="h-10 w-10 mx-auto text-muted-foreground/40 mb-3" />
              <p className="text-muted-foreground">
                {filter === "all" ? "No tasks yet. Add your first one above." : `No ${filter} tasks.`}
              </p>
            </div>
          ) : (
            filtered.map((task) => (
              <div
                key={task.id}
                className="group flex items-center gap-3 p-4 bg-gradient-card border border-border/50 rounded-xl shadow-sm hover:shadow-md transition-smooth animate-scale-in"
              >
                <button
                  onClick={() => toggleTask(task)}
                  className="shrink-0 transition-bounce hover:scale-110"
                  aria-label={task.status === "completed" ? "Mark pending" : "Mark complete"}
                >
                  {task.status === "completed" ? (
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground/50 group-hover:text-primary transition-smooth" />
                  )}
                </button>
                <span
                  className={`flex-1 text-base ${
                    task.status === "completed"
                      ? "line-through text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  {task.title}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 transition-smooth text-muted-foreground hover:text-destructive"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
