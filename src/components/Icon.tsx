import {
  TestTubeDiagonal, HeartPulse, UserRound, Bandage, Flower2, Activity, Pill,
  Waypoints, Droplets, Car, BriefcaseMedical, ShieldPlus, type LucideProps,
} from "lucide-react";
import type { Service } from "@/lib/services";

const map = { TestTubeDiagonal, HeartPulse, UserRound, Bandage, Flower2, Activity, Pill, Waypoints, Droplets, Car, BriefcaseMedical, ShieldPlus };

export default function ServiceIcon({ name, ...props }: { name: Service["icon"] } & LucideProps) {
  const C = map[name];
  return <C {...props} />;
}
