import React from 'react';
import { 
  Pickaxe, 
  Droplet, 
  Globe, 
  Hotel, 
  Users, 
  Building2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Quote,
  Calendar,
  Clock,
  Briefcase,
  Play,
  Pause,
  Award,
  Users2,
  TrendingUp,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Compass,
  FileCheck2,
  Truck,
  Leaf,
  MessageSquare
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Pickaxe,
  Droplet,
  Globe,
  Hotel,
  Users,
  Building2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Quote,
  Calendar,
  Clock,
  Briefcase,
  Play,
  Pause,
  Award,
  Users2,
  TrendingUp,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Compass,
  FileCheck2,
  Truck,
  Leaf,
  MessageSquare
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "", size = 24 }: LucideIconProps) {
  const IconComponent = iconMap[name] || Globe;
  return <IconComponent className={className} size={size} />;
}
