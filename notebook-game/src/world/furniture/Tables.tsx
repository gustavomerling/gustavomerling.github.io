import { TableBase } from './TableBase';
import type { FootProps } from './types';

export function CoffeeTable(p: FootProps) {
  return <TableBase {...p} h={0.75} top="#8b6f52" legs="#2c2c2c" />;
}

export function Desk(p: FootProps) {
  return <TableBase {...p} h={0.74} top="#d8d4cc" legs="#3a3a3a" />;
}

export function Table(p: FootProps) {
  return <TableBase {...p} h={0.75} top="#9a9a92" legs="#444" />;
}
