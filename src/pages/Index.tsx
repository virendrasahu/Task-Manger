import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight, CheckCircle2, Lock, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) navigate("/dashboard", { replace: true });
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-mesh">
      {/* Nav */}
      <header className="container max-w-6xl flex items-center justify-between h-20">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">TaskFlow</span>
        </div>
        <Button asChild variant="ghost">
          <Link to="/auth">Log in</Link>
        </Button>
      </header>

      {/* Hero */}
      <main className="container max-w-6xl px-4">
        <section className="text-center py-20 sm:py-28 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Mini SaaS · Multi-user task management
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] max-w-4xl mx-auto">
            Your tasks,{" "}
            <span className="text-gradient">organized beautifully</span>.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Sign up, log in, and manage your private to-do list. Secure authentication,
            real-time updates, and a focused workspace built just for you.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild variant="hero" size="xl">
              <Link to="/auth">
                Get started free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl">
              <Link to="/auth">I already have an account</Link>
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="grid sm:grid-cols-3 gap-4 pb-24">
          {[
            { icon: Lock, title: "Private by default", desc: "Row-level security ensures only you see your tasks. Ever." },
            { icon: Zap, title: "Fast & focused", desc: "Add, complete, and delete tasks with delightful interactions." },
            { icon: CheckCircle2, title: "Built to ship", desc: "Production-ready auth, database, and policies — deploy in one click." },
          ].map((f) => (
            <div key={f.title} className="bg-gradient-card border border-border/50 rounded-2xl p-6 shadow-sm hover:shadow-elegant transition-smooth">
              <div className="h-10 w-10 rounded-lg bg-accent text-accent-foreground flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Index;
