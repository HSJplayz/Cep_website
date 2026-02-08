"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  Zap,
  Trophy,
  Target,
  BookOpen,
  Users,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockProblems, mockLeaderboard, topicLabels } from "@/lib/mock-data";
import { TechStackMarquee } from "@/components/tech-stack-marquee";
import { PlacementLogo } from "@/components/placement-logo";

const stats = [
  { label: "Problems", value: "500+", icon: Code2 },
  { label: "Users", value: "50K+", icon: Users },
  { label: "Companies", value: "100+", icon: Building2 },
  { label: "Success Rate", value: "89%", icon: TrendingUp },
];

const features = [
  {
    icon: Target,
    title: "Topic-Focused Practice",
    description: "Master arrays, trees, graphs, dynamic programming, and more with curated problem sets.",
  },
  {
    icon: Zap,
    title: "Company-Specific Prep",
    description: "Practice questions frequently asked at Google, Amazon, Meta, and other top companies.",
  },
  {
    icon: BookOpen,
    title: "Step-by-Step Hints",
    description: "Get progressive hints to guide your thinking without spoiling the solution.",
  },
  {
    icon: Trophy,
    title: "Track Your Progress",
    description: "Visualize your improvement with detailed analytics and streak tracking.",
  },
];

const companies = ["Google", "Amazon", "Meta", "Microsoft", "Apple", "Netflix", "Uber", "Airbnb"];

export default function Home() {
  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20
      }
    },
  } as const;

  const revealText = {
    hidden: { y: "100%" },
    show: {
      y: "0%",
      transition: {
        ease: [0.33, 1, 0.68, 1],
        duration: 0.8
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-12">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none opacity-30" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center bg-background/0">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-8 px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 mr-2" />
                Now with AI-powered hints
              </Badge>
            </motion.div>

            <div className="overflow-hidden mb-6">
              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                Master Data Structures
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-8">
              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-accent"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                Ace Your Interviews
              </motion.h1>
            </div>

            <motion.p
              variants={fadeInUp}
              className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground mb-12 leading-relaxed"
            >
              Practice interview questions from top tech companies. Build problem-solving skills
              with our curated collection of data structure and algorithm challenges.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
            >
              <Link href="/problems" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-lg rounded-full shadow-[0_0_20px_-5px_rgba(var(--primary),0.5)] hover:shadow-[0_0_25px_-5px_rgba(var(--primary),0.6)] transition-all">
                  Start Practicing
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/signup" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 h-14 px-8 text-lg rounded-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-all">
                  Create Free Account
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 bg-background/0"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-card/30 border border-border/50 backdrop-blur-md hover:bg-card/50 transition-colors"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1 tracking-tight">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide opacity-80">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Marquee Section */}
      <section className="relative z-20 border-t border-border/40">
        <TechStackMarquee />
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight">
              Why Choose Placement<span className="text-primary">360</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Everything you need to prepare for technical interviews at top tech companies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-card/40 border border-border/40 hover:border-primary/40 hover:bg-card/60 transition-all group backdrop-blur-sm"
              >
                <div className="mb-6 p-4 w-fit rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors ring-1 ring-white/10">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Problems Section */}
      <section className="py-32 bg-secondary/20 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight">
              Popular Problems
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Start with these frequently asked interview questions
            </p>
          </motion.div>

          <div className="grid gap-4 max-w-4xl mx-auto">
            {mockProblems.slice(0, 5).map((problem, index) => (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/problems/${problem.slug}`}>
                  <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all flex items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-base font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                        {problem.id}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold group-hover:text-primary transition-colors mb-2">
                          {problem.title}
                        </h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant="secondary"
                            className={`text-xs px-2.5 py-0.5 ${problem.difficulty === "easy"
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                              : problem.difficulty === "medium"
                                ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                              }`}
                          >
                            {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                          </Badge>
                          {problem.topics.slice(0, 3).map((topic) => (
                            <Badge key={topic} variant="outline" className="text-xs border-white/10">
                              {topicLabels[topic]}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <div className="text-lg font-bold">{problem.acceptance.toFixed(1)}%</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">Acceptance</div>
                      </div>
                      <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/problems">
              <Button variant="outline" size="lg" className="gap-2 rounded-full px-8 h-12 border-primary/20 hover:bg-primary/5 hover:text-primary">
                View All Problems
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight">
              Detailed Company Tags
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Target your preparation for your dream company
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
            {companies.map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-8 py-4 rounded-2xl bg-card border border-border/50 text-lg font-medium hover:border-primary/40 hover:bg-muted/50 transition-all cursor-default shadow-sm hover:shadow-md"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard Section */}
      <section className="py-32 bg-gradient-to-t from-secondary/20 to-background border-t border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight">
              Top Performers
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Compete with developers worldwide
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {mockLeaderboard.slice(0, 5).map((entry, index) => (
              <motion.div
                key={entry.user.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`flex items-center gap-6 p-5 rounded-2xl mb-4 transition-all hover:scale-[1.02] ${index === 0
                  ? "bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 shadow-[0_0_30px_-10px_rgba(245,158,11,0.2)]"
                  : index === 1
                    ? "bg-gradient-to-r from-slate-400/10 to-gray-400/10 border border-slate-400/20"
                    : index === 2
                      ? "bg-gradient-to-r from-orange-600/10 to-amber-600/10 border border-orange-600/20"
                      : "bg-card border border-border/50"
                  }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-base shadow-sm ${index === 0
                    ? "bg-amber-500 text-white"
                    : index === 1
                      ? "bg-slate-400 text-white"
                      : index === 2
                        ? "bg-orange-600 text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                >
                  {entry.rank}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg">{entry.user.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {entry.problemsSolved} problems solved
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xl text-primary">{entry.score}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">points</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/leaderboard">
              <Button variant="ghost" size="lg" className="gap-2 text-muted-foreground hover:text-foreground">
                View Full Leaderboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[100px] rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 blur-[100px] rounded-full" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-6xl font-bold mb-8 tracking-tight">
              Ready to Start?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
              Join thousands of developers who have landed their dream jobs at top tech companies.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto h-16 px-10 text-xl rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all shadow-xl">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/50 py-16 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2.5 mb-6">
                <PlacementLogo className="h-10 w-10 text-primary" />
                <span className="text-2xl font-bold tracking-tight">
                  Placement<span className="text-primary">360</span>
                </span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                The ultimate platform for mastering data structures, algorithms, and technical interviews.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-foreground">Platform</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link href="/problems" className="hover:text-primary transition-colors">Problems</Link></li>
                <li><Link href="/leaderboard" className="hover:text-primary transition-colors">Leaderboard</Link></li>
                <li><Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-foreground">Community</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Discord</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Twitter</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">LinkedIn</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>© 2024 CodePrep. All rights reserved.</div>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-foreground">Privacy</Link>
              <Link href="#" className="hover:text-foreground">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
