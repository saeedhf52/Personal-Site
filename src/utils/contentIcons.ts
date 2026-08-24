import { BarChart3, BrainCircuit, ClipboardList, Code2, Compass, Database, GraduationCap, Lightbulb, Rocket, ShieldCheck, Sparkles, Users, Wrench, type LucideIcon } from "lucide-react";
const iconMap: Record<string, LucideIcon> = { brain: BrainCircuit, chart: BarChart3, clipboard: ClipboardList, code: Code2, compass: Compass, database: Database, graduation: GraduationCap, lightbulb: Lightbulb, rocket: Rocket, shield: ShieldCheck, sparkles: Sparkles, users: Users, wrench: Wrench };
export function getContentIcon(key?: string): LucideIcon { return iconMap[key || ""] || Sparkles; }
