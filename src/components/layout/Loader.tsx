import type { LoaderState } from '@/app/boot';
import { cx } from '@/lib/cx';
import './Loader.scss';

/** Covers the page until the fonts are in, then slides up. */
export function Loader({ state }: { state: LoaderState }) {
  if (state === 'gone') return null;
  return <div className={cx('loader', state === 'leaving' && 'loader--out')} aria-hidden="true" />;
}
