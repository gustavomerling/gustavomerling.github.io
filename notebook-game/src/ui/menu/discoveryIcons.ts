import {
  Mail,
  MessageSquare,
  Globe,
  Link2,
  FileText,
  StickyNote,
  Terminal,
  Image,
  Map,
  CalendarDays,
  Search,
  Cloud,
  Smartphone,
  CreditCard,
  Car,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react';
import type { AccessLevel, SourceType } from '../../game/discovery';

export const SOURCE_ICONS: Record<SourceType, LucideIcon> = {
  letter: Mail,
  email: Mail,
  message: MessageSquare,
  forum: Globe,
  site: Link2,
  file: FileText,
  note: StickyNote,
  terminal: Terminal,
  photo: Image,
  maps: Map,
  calendar: CalendarDays,
  browser: Search,
  cloud: Cloud,
  social: Smartphone,
  bank: CreditCard,
  uber: Car,
  boApp: ShieldAlert,
};

export const ACCESS_LABELS: Record<AccessLevel, string> = {
  public: 'Público',
  unlocked: 'Desbloqueado',
  search: 'Investigar',
  hidden: 'Oculto',
  final: 'Resolução',
};
