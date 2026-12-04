import {
  Award,
  BookOpen,
  Cpu,
  HeartHandshake,
  Rocket,
  Share2,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const focusIcons: Record<string, LucideIcon> = {
  mentorship: Users,
  career: TrendingUp,
  leadership: Award,
  entrepreneurship: Rocket,
  technology: Cpu,
  personal: HeartHandshake,
  networking: Share2,
  knowledge: BookOpen,
};
