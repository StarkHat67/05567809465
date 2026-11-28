const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatBRL(cents: number): string {
  return brlFormatter.format((cents || 0) / 100);
}

export function centsToInputValue(cents: number): string {
  return ((cents || 0) / 100).toFixed(2).replace('.', ',');
}

export function parseInputValueToCents(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/\./g, '').replace(',', '.');
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num * 100);
}

export function normalizeWhatsappDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatWhatsappDisplay(digits: string): string {
  const clean = normalizeWhatsappDigits(digits);
  if (!clean) return '';
  if (clean.length === 13 && clean.startsWith('55')) {
    return `+55 (${clean.slice(2, 4)}) ${clean.slice(4, 9)}-${clean.slice(9)}`;
  }
  if (clean.length === 12 && clean.startsWith('55')) {
    return `+55 (${clean.slice(2, 4)}) ${clean.slice(4, 8)}-${clean.slice(8)}`;
  }
  if (clean.length === 11) {
    return `(${clean.slice(0, 2)}) ${clean.slice(2, 7)}-${clean.slice(7)}`;
  }
  return `+${clean}`;
}
