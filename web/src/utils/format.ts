export const PROJECT_STATUS_ORDER: Record<string, number> = {
  'Active Lead Scope': 0,
  'Archived Blueprint': 1,
  Prototype: 2,
};

export function projectBadgeVariant(status: string): 'accent' | 'muted' | 'amber' {
  if (status === 'Active Lead Scope') return 'accent';
  if (status === 'Prototype') return 'amber';
  return 'muted';
}

export function adrBadgeVariant(status?: string): 'accent' | 'muted' | 'amber' | 'superseded' {
  if (status === 'Accepted') return 'accent';
  if (status === 'Proposed') return 'amber';
  if (status === 'Superseded') return 'superseded';
  return 'muted';
}

export function noteTypeLabel(type: 'adr' | 'note' | 'essay'): string {
  if (type === 'adr') return 'ADR';
  if (type === 'note') return 'Note';
  return 'Essay';
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
