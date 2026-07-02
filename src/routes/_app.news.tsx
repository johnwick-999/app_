import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bell, Megaphone, Sparkles, Star } from "lucide-react";
import { SectionTitle } from "@/components/AppShell";
import { UpcomingEventCard } from "@/components/UpcomingEventCard";
import { ArcadeLights } from "@/components/ArcadeLights";
import { DoodleManifesto } from "@/components/DoodleManifesto";

export const Route = createFileRoute("/_app/news")({
  component: NewsPage,
});

const notifications = [
  {
    id: 1,
    title: "New Game Released!",
    message: "Pac-Man Arcade is now live. Come munch those coins!",
    time: "2 hours ago",
    icon: Sparkles,
    color: "var(--candy)",
  },
  {
    id: 2,
    title: "Weekend Bonus Ready",
    message: "Claim your special weekend top-up in the wallet section.",
    time: "5 hours ago",
    icon: Star,
    color: "var(--sun)",
  },
  {
    id: 3,
    title: "System Update",
    message: "We've improved the animations for a smoother arcade experience.",
    time: "1 day ago",
    icon: Megaphone,
    color: "var(--mint)",
  },
];

function NewsPage() {
  return (
    <div className="flex flex-col gap-6">
      <ArcadeLights />
      <SectionTitle 
        icon={<Bell className="h-5 w-5 text-[color:var(--sun)]" />} 
        title="News" 
        subtitle="Stay updated with the latest drops" 
      />

      <div className="flex flex-col gap-4">
        <p className="px-1 text-[11px] font-extrabold uppercase tracking-widest text-[color:var(--muted-foreground)] opacity-70">
          Featured Event
        </p>
        <UpcomingEventCard />
      </div>

      <div className="flex flex-col gap-4">
        <p className="px-1 text-[11px] font-extrabold uppercase tracking-widest text-[color:var(--muted-foreground)] opacity-70">
          Arcade Culture
        </p>
        <DoodleManifesto />
      </div>

      <div className="flex flex-col gap-3">
        <p className="px-1 text-[11px] font-extrabold uppercase tracking-widest text-[color:var(--muted-foreground)] opacity-70">
          Recent Notifications
        </p>
        <div className="flex flex-col gap-2">
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="candy-card flex items-start gap-4 p-4 gold-border border-opacity-10"
              style={{ background: "var(--surface-2)" }}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl" 
                   style={{ background: `color-mix(in oklch, ${n.color}, transparent 85%)` }}>
                <n.icon className="h-5 w-5" style={{ color: n.color }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-bold">{n.title}</p>
                  <span className="text-[9px] font-bold text-white/30 uppercase">{n.time}</span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-white/60">
                  {n.message}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
