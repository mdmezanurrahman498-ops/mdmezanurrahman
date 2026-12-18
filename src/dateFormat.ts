// Display-only date formatting: always day–month–year.
// Stored values stay ISO (YYYY-MM-DD / timestamps) and are never changed here.
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const monthsBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const bnDigits = (value: string | number) => String(value).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)])

// "18 December 2026" / "১৮ ডিসেম্বর ২০২৬". Non-full-date values (e.g. a
// year on its own) are returned unchanged.
export function formatDayMonthYear(value: unknown, bn: boolean): string {
  if (!value) return ''
  const raw = String(value).trim()
  let day: number, month: number, year: number
  const dateOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (dateOnly) {
    // Parse the parts directly so the calendar day never shifts with timezone.
    year = Number(dateOnly[1]); month = Number(dateOnly[2]); day = Number(dateOnly[3])
  } else {
    const parsed = new Date(raw)
    if (Number.isNaN(parsed.getTime())) return raw
    day = parsed.getDate(); month = parsed.getMonth() + 1; year = parsed.getFullYear()
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) return raw
  return bn
    ? `${bnDigits(day)} ${monthsBn[month - 1]} ${bnDigits(year)}`
    : `${day} ${monthsEn[month - 1]} ${year}`
}

// "18/12/2026" from a stored YYYY-MM-DD value, for the admin date fields.
export function formatDayMonthYearNumeric(value: unknown): string {
  const match = String(value ?? '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return match ? `${match[3]}/${match[2]}/${match[1]}` : ''
}
