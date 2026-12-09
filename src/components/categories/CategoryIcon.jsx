"use client";

import {
  Briefcase,
  Car,
  CreditCard,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  Home,
  PiggyBank,
  ShoppingBag,
  Tag,
  Utensils,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  Tag,
  Home,
  Utensils,
  Car,
  HeartPulse,
  GraduationCap,
  Gamepad2,
  CreditCard,
  Briefcase,
  ShoppingBag,
  Zap,
  PiggyBank,
};

export default function CategoryIcon({ name = "Tag", className = "h-4 w-4" }) {
  const Icon = ICON_MAP[name] || Tag;
  return <Icon className={className} />;
}
