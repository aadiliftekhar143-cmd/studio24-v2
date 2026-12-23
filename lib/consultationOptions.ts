// Shared by the public consultation form and its API route, so the two always
// agree on which property configurations belong to which service.

export const OTHERS = 'Others';
export const CUSTOM_TEXT_MIN = 2;
export const CUSTOM_TEXT_MAX = 100;

const HOME_CONFIGS = [
  '2BHK Flat',
  '3BHK Flat',
  '4BHK+ Flat',
  'Duplex / Penthouse',
  'Villa / Bungalow',
  'Independent House',
];

const OFFICE_CONFIGS = [
  'Small Office (up to 1,000 sq.ft)',
  'Corporate Office (1,000+ sq.ft)',
  'Co-working Space',
  'Store / Retail Showroom',
];

export const DEFAULT_SERVICE = 'Full Turnkey Residential';

/** Service type -> property configurations. "Others" takes free text only, so its list is empty. */
export const SERVICE_CONFIGS: Record<string, string[]> = {
  [DEFAULT_SERVICE]: [...HOME_CONFIGS, OTHERS],
  'Complete Home Renovation': [...HOME_CONFIGS, OTHERS],
  'Commercial Office Space Consultation': [...OFFICE_CONFIGS, OTHERS],
  'Full Turnkey Commercial': [...OFFICE_CONFIGS, 'Clinic', 'Salon / Spa', OTHERS],
  'Full Turnkey Hospitality': ['Restaurant', 'Cafe', 'Hotel', 'Banquet Hall', OTHERS],
  'Design & 3D Consultation Only': ['Home', 'Office', 'Store', 'Restaurant / Cafe', 'Hotel', OTHERS],
  [OTHERS]: [],
};

export const SERVICE_TYPES = Object.keys(SERVICE_CONFIGS);

// Letters and digits of any script (Hindi included, with its vowel signs and joiners)
// plus basic punctuation. Must start with a letter or digit, so markup and
// spreadsheet formulas are rejected.
const CUSTOM_TEXT_PATTERN = /^[\p{L}\p{N}][\p{L}\p{M}\p{N}\u200C\u200D .,&'()/+-]*$/u;

type Result<T> = ({ ok: true } & T) | { ok: false; error: string };

function validateCustomText(value: unknown, label: string): Result<{ text: string }> {
  const text = typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
  if (text.length < CUSTOM_TEXT_MIN || text.length > CUSTOM_TEXT_MAX) {
    return {
      ok: false,
      error: `Please describe your ${label} (${CUSTOM_TEXT_MIN} to ${CUSTOM_TEXT_MAX} characters).`,
    };
  }
  if (!CUSTOM_TEXT_PATTERN.test(text)) {
    return {
      ok: false,
      error: `Your ${label} can only contain letters, numbers and basic punctuation (. , & ' ( ) / + -).`,
    };
  }
  return { ok: true, text };
}

/** Validates the service / configuration pair and returns the values to store. */
export function resolveProjectSelection(input: {
  serviceType?: unknown;
  serviceTypeOther?: unknown;
  propertyConfig?: unknown;
  propertyConfigOther?: unknown;
}): Result<{ serviceType: string; propertyConfig: string }> {
  const { serviceType, propertyConfig } = input;
  if (typeof serviceType !== 'string' || !SERVICE_TYPES.includes(serviceType)) {
    return { ok: false, error: 'Please select a valid service type.' };
  }

  let service = serviceType;
  if (serviceType === OTHERS) {
    const custom = validateCustomText(input.serviceTypeOther, 'service type');
    if (!custom.ok) return custom;
    service = `${OTHERS}: ${custom.text}`;
  } else if (typeof propertyConfig !== 'string' || !SERVICE_CONFIGS[serviceType].includes(propertyConfig)) {
    return { ok: false, error: 'Please select a property configuration that matches the service type.' };
  }

  if (serviceType !== OTHERS && propertyConfig !== OTHERS) {
    return { ok: true, serviceType: service, propertyConfig: propertyConfig as string };
  }

  const custom = validateCustomText(input.propertyConfigOther, 'property configuration');
  if (!custom.ok) return custom;
  return { ok: true, serviceType: service, propertyConfig: `${OTHERS}: ${custom.text}` };
}
