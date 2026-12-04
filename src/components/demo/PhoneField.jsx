import { Phone } from 'lucide-react';

// Country codes for the phone field: Star's two office countries first, then
// the countries most of its customers call from, then the rest of the
// common ones. `digits` is the national number's length where it's fixed.
export const COUNTRIES = [
  { code: 'IN', dial: '91', name: 'India', digits: [10] },
  { code: 'CA', dial: '1', name: 'Canada', digits: [10] },
  { code: 'US', dial: '1', name: 'United States', digits: [10] },
  { code: 'GB', dial: '44', name: 'United Kingdom', digits: [10] },
  { code: 'AE', dial: '971', name: 'United Arab Emirates', digits: [8, 9] },
  { code: 'AU', dial: '61', name: 'Australia', digits: [9] },
  { code: 'DE', dial: '49', name: 'Germany' },
  { code: 'MX', dial: '52', name: 'Mexico', digits: [10] },
  { code: 'SG', dial: '65', name: 'Singapore', digits: [8] },
  { code: 'OTHER', dial: '', name: 'Other (type the + code)' },
];

const byCode = (code) => COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];

// Checks a phone number for the chosen country. Returns an error message,
// or '' when it's fine (or empty and optional). Spaces, dashes, dots and
// brackets are allowed while typing.
export function phoneError(country, number, { required = true } = {}) {
  const raw = number.trim();
  if (!raw) return required ? 'Please enter your phone number.' : '';
  if (/[^\d\s().+-]/.test(raw)) return 'Use digits only (spaces and dashes are fine).';
  const c = byCode(country);
  let digits = raw.replace(/\D/g, '');
  if (c.code === 'OTHER') {
    if (!raw.startsWith('+')) return 'Start with + and the country code, e.g. +33 1 23 45 67 89.';
    return digits.length >= 8 && digits.length <= 15 ? '' : 'That number looks too short or too long.';
  }
  if (raw.startsWith('+')) {
    if (!digits.startsWith(c.dial)) return `This number doesn't start with +${c.dial}. Pick its country, or leave out the + code.`;
    digits = digits.slice(c.dial.length);
  }
  if (c.dial === '1' && digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  if (digits.startsWith('0')) digits = digits.replace(/^0+/, '');
  const ok = c.digits ? c.digits.includes(digits.length) : digits.length >= 6 && digits.length <= 13;
  if (!ok) return c.digits ? `Numbers in ${c.name} have ${c.digits.join(' or ')} digits after +${c.dial}.` : 'That number looks too short or too long.';
  if (c.code === 'IN' && !/^[6-9]/.test(digits)) return 'An Indian mobile number starts with 6, 7, 8 or 9.';
  return '';
}

// The number in international form (+919876543210), for the CRM and email.
export function toE164(country, number) {
  const c = byCode(country);
  let digits = number.replace(/\D/g, '');
  if (c.code === 'OTHER') return `+${digits}`;
  if (number.trim().startsWith('+') && digits.startsWith(c.dial)) digits = digits.slice(c.dial.length);
  if (c.dial === '1' && digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  return `+${c.dial}${digits.replace(/^0+/, '')}`;
}

// A phone number with its country code, in the demo form's style. The
// country select and the number share one label; errors are announced.
export default function PhoneField({ id, label = 'Phone number', country, number, onCountry, onNumber, error, optional = false }) {
  return (
    <div className="dm-field">
      <label htmlFor={`${id}-number`}>
        {label}
        {optional && <small> (optional)</small>}
      </label>
      <div className="dm-phone">
        <select
          id={`${id}-country`}
          name="country"
          className="dm-cc"
          value={country}
          onChange={(e) => onCountry(e.target.value)}
          aria-label="Country code"
          autoComplete="tel-country-code"
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.dial ? `${c.name} (+${c.dial})` : c.name}
            </option>
          ))}
        </select>
        <div className="dm-input">
          <Phone size={17} aria-hidden="true" />
          <input
            id={`${id}-number`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder={country === 'IN' ? '98765 43210' : country === 'OTHER' ? '+33 1 23 45 67 89' : '514 555 0123'}
            value={number}
            onChange={(e) => onNumber(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </div>
      </div>
      {error && (
        <p className="dm-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
