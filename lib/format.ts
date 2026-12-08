export function formatBanglaDate(value: string): string {
  const date = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('bn-BD-u-nu-latn', {
    day: value.length === 7 ? undefined : 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('bn-BD-u-nu-latn').format(value);
}

export function formatBDT(value: number): string {
  return new Intl.NumberFormat('bn-BD-u-nu-latn', {
    style: 'currency',
    currency: 'BDT',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
}

export function formatLocalizedDate(value: string): string {
  const date = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('bn-BD-u-nu-latn', {
    day: value.length === 7 ? undefined : 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
