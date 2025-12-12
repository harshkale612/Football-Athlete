export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
export function formatNumber(value) {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return `${value}`;
}
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
