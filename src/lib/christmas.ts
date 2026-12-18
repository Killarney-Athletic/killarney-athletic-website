const dublinDate = new Intl.DateTimeFormat('en-IE', {
  timeZone: 'Europe/Dublin',
  month: 'numeric',
  day: 'numeric',
});

export function getHeroSeason(now = new Date()): 'christmas' | 'new-year' | null {
  const parts = dublinDate.formatToParts(now);
  const month = Number(parts.find((part) => part.type === 'month')?.value);
  const day = Number(parts.find((part) => part.type === 'day')?.value);
  if (month === 12 && day >= 13) return 'christmas';
  if (month === 1 && day <= 5) return 'new-year';
  return null;
}
