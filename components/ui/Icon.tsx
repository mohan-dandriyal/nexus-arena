import { BadgePercent, Cake, CalendarCheck2, Clock3, Coffee, Cpu, Flag, Gamepad2, Gauge, Gift, GraduationCap, Headphones, Mic2, Monitor, MonitorUp, MousePointerClick, Network, Settings2, ShieldCheck, Sofa, Timer, Trophy, Users, UsersRound, Video, Wifi } from "lucide-react";
import { FaDiscord, FaFlagCheckered, FaInstagram, FaTwitch, FaXTwitter, FaYoutube } from "react-icons/fa6";

/** Maps the icon names used in data/template.json to icon components. */
const icons = {
  BadgePercent, Cake, CalendarCheck2, Clock3, Coffee, Cpu, Flag, Gamepad2, Gauge, Gift, GraduationCap, Headphones, Mic2, Monitor, MonitorUp,
  MousePointerClick, Network, Settings2, ShieldCheck, Sofa, Timer, Trophy, Users, UsersRound, Video, Wifi,
  FlagCheckered: FaFlagCheckered, Discord: FaDiscord, Twitch: FaTwitch, Instagram: FaInstagram, X: FaXTwitter, YouTube: FaYoutube,
};

export type IconName = keyof typeof icons;

export default function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const Component = icons[name as IconName] ?? Gamepad2;
  return <Component size={size} className={className}/>;
}
