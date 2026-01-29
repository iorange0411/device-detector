import type { DetectInput, DetectRules, DeviceDetectorInfo, DeviceType } from './types';

function normalizeVersion(version: string) {
  return version.replace(/_/g, '.');
}

function getDefaultRules(): Required<DetectRules> {
  return {
    deviceType: [
      { type: 'tablet', regex: /iPad|Tablet|PlayBook|Silk/i },
      { type: 'mobile', regex: /Mobi|Mobile|iPhone|iPod|Android.*Mobile/i },
      { type: 'desktop', regex: /.*/ }
    ],
    os: [
      { name: 'iOS', regex: /iPhone OS ([0-9._]+)/i, version: (m) => normalizeVersion(m[1] ?? '') },
      { name: 'iOS', regex: /CPU (?:iPhone )?OS ([0-9._]+) like Mac OS X/i, version: (m) => normalizeVersion(m[1] ?? '') },
      { name: 'Android', regex: /Android ([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'Windows', regex: /Windows NT ([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'macOS', regex: /Mac OS X ([0-9._]+)/i, version: (m) => normalizeVersion(m[1] ?? '') },
      { name: 'Linux', regex: /Linux/i, version: () => '' }
    ],
    browser: [
      { name: 'Edge', regex: /Edg\/([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'Chrome', regex: /Chrome\/([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'Firefox', regex: /Firefox\/([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'Safari', regex: /Version\/([0-9.]+).*Safari/i, version: (m) => m[1] ?? '' },
      { name: 'Opera', regex: /OPR\/([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'IE', regex: /MSIE ([0-9.]+)/i, version: (m) => m[1] ?? '' },
      { name: 'IE', regex: /Trident\/.*rv:([0-9.]+)/i, version: (m) => m[1] ?? '' }
    ],
    model: [
      { model: 'iPhone', regex: /iPhone/i },
      { model: 'iPad', regex: /iPad/i },
      { model: 'iPod', regex: /iPod/i },
      { model: 'Android', regex: /Android/i },
      { model: 'Windows PC', regex: /Windows/i },
      { model: 'Mac', regex: /Macintosh|Mac OS X/i },
      { model: 'Linux', regex: /Linux/i }
    ]
  };
}

function pickFromRules(
  rules: Array<{ name: string; regex: RegExp; version?: (match: RegExpMatchArray) => string }>,
  ua: string
) {
  for (const r of rules) {
    const match = ua.match(r.regex);
    if (!match) continue;
    return { name: r.name, version: r.version ? r.version(match) : match[1] ?? '' };
  }
  return { name: 'Unknown', version: '' };
}

function pickDeviceType(rules: Array<{ type: DeviceType; regex: RegExp }>, ua: string): DeviceType {
  for (const r of rules) {
    if (r.regex.test(ua)) return r.type;
  }
  return 'unknown';
}

function pickModel(rules: Array<{ model: string; regex: RegExp }>, ua: string) {
  for (const r of rules) {
    if (r.regex.test(ua)) return r.model;
  }
  return 'Unknown';
}

export function detectDeviceInfo(input: DetectInput = {}, customRules?: DetectRules): DeviceDetectorInfo {
  const ua = input.ua ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  const platform = input.platform ?? (typeof navigator !== 'undefined' ? (navigator.platform || '') : '');
  const rules = { ...getDefaultRules(), ...(customRules ?? {}) } as Required<DetectRules>;

  const os = pickFromRules(rules.os, ua);
  const browser = pickFromRules(rules.browser, ua);
  const deviceType = pickDeviceType(rules.deviceType, ua);
  const model = pickModel(rules.model, ua);

  const width = input.screen?.width ?? (typeof window !== 'undefined' ? window.screen.width : 0);
  const height = input.screen?.height ?? (typeof window !== 'undefined' ? window.screen.height : 0);
  const pixelRatio =
    input.screen?.pixelRatio ??
    (typeof window !== 'undefined' && typeof window.devicePixelRatio === 'number' ? window.devicePixelRatio : 1);

  const online = input.online ?? (typeof navigator !== 'undefined' ? navigator.onLine : true);
  const conn =
    input.connection ??
    (typeof navigator !== 'undefined' && (navigator as any).connection ? (navigator as any).connection : undefined);
  const networkType = (conn?.type || conn?.effectiveType || (online ? 'unknown' : 'offline')) as string;

  return {
    os: { name: os.name, version: os.version || '' },
    device: { type: deviceType, model },
    browser: { name: browser.name, version: browser.version || '' },
    screen: { width, height, pixelRatio },
    network: { online: Boolean(online), type: networkType },
    ua,
    userAgent: ua,
    platform
  };
}
