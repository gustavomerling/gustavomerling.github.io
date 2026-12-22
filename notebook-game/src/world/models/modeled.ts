import { createElement, type ComponentType } from 'react';
import type { FootProps } from '../furniture/types';
import { Model } from './Model';
import type { ModelName } from './registry';

/** Furniture component from a model drawn for a `w` x `d` footprint: stretches to the footprint of the plan. */
export function modeled(name: ModelName, w: number, d: number): ComponentType<FootProps> {
  return function Modeled(foot: FootProps) {
    return createElement(Model, { name, scale: [foot.w / w, 1, foot.d / d] });
  };
}
