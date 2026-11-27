import { isDevMode } from '@angular/core';
import { Txt, isTodo } from '../data/portfolio.data';

/**
 * Placeholders for missing facts show while developing (`npm start`), so you
 * can see what is left to add, and are left out of the production build
 * (`npm run build`, which is what gets prerendered and deployed).
 */
export const showTodos = (): boolean => isDevMode();

/** Whether to render this text at all: always when known, a placeholder only in development. */
export const isShown = (value: Txt | undefined): boolean =>
  value !== undefined && (!isTodo(value) || showTodos());
