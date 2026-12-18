import { StatsData, UiData } from "@/types/template.type";
import type { StatsVariant } from "@/types/template.type";
import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";

export default function StatsBand({ variant = "venue", className = "" }: { variant?: StatsVariant; className?: string }) {
  return <section className={`stats-band ${className}`} aria-label={UiData.statsLabel}>
    {StatsData[variant].items.map(({ icon, value, suffix, label }) => <div key={label} className="stat-item">
      <span className="stat-icon"><Icon name={icon} size={22}/></span>
      <strong><CountUp to={value} suffix={suffix}/></strong>
      <span>{label}</span>
    </div>)}
  </section>;
}
