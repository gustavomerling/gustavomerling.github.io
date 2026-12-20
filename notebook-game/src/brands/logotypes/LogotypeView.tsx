import { StyledLogotype } from './StyledLogotype';
import {
  BESPOKE_BRAND_LOGOTYPES,
  BESPOKE_MONOPOLY_LOGOTYPES,
  STYLED_BRAND_SPECS,
  STYLED_MONOPOLY_SPECS,
} from './registry';

interface LogotypeViewProps {
  id: string;
  kind: 'brand' | 'monopoly';
  name?: string;
  palette?: string[];
}

/** Renders the transparent typographic logotype for any brand or monopoly. */
export function LogotypeView({ id, kind, name, palette }: LogotypeViewProps) {
  const Component = kind === 'monopoly' ? BESPOKE_MONOPOLY_LOGOTYPES[id] : BESPOKE_BRAND_LOGOTYPES[id];
  if (Component) {
    return <Component name={name} palette={palette} />;
  }
  const spec = kind === 'monopoly' ? STYLED_MONOPOLY_SPECS[id] : STYLED_BRAND_SPECS[id];
  if (spec) {
    return <StyledLogotype spec={spec} />;
  }
  return null;
}
