import { Bed, Coffee, Laptop, Search, Utensils, type LucideIcon } from 'lucide-react';
import type { StepId } from '../../game/guide';

export const STEP_ICONS: Record<StepId, LucideIcon> = { coffee: Coffee, work: Laptop, dinner: Utensils, investigate: Search, sleep: Bed };
