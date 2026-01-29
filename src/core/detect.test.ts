import { describe, expect, it } from 'vitest';
import { detectDeviceInfo } from './detect';

describe('detectDeviceInfo', () => {
  it('detects iOS Safari on iPhone', () => {
    const ua =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1';
    const info = detectDeviceInfo(
      { ua, platform: 'iPhone', screen: { width: 390, height: 844, pixelRatio: 3 }, online: true },
      undefined
    );
    expect(info.os.name).toBe('iOS');
    expect(info.os.version).toBe('16.5');
    expect(info.device.type).toBe('mobile');
    expect(info.device.model).toBe('iPhone');
    expect(info.browser.name).toBe('Safari');
    expect(info.browser.version).toBe('16.5');
  });

  it('detects Android Chrome on mobile', () => {
    const ua =
      'Mozilla/5.0 (Linux; Android 13; Pixel 7 Build/TQ3A.230605.012) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.43 Mobile Safari/537.36';
    const info = detectDeviceInfo({ ua, platform: 'Linux armv8l', online: true }, undefined);
    expect(info.os.name).toBe('Android');
    expect(info.os.version).toBe('13');
    expect(info.device.type).toBe('mobile');
    expect(info.browser.name).toBe('Chrome');
    expect(info.browser.version).toBe('120.0.6099.43');
  });

  it('detects iPad as tablet', () => {
    const ua =
      'Mozilla/5.0 (iPad; CPU OS 15_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1';
    const info = detectDeviceInfo({ ua }, undefined);
    expect(info.os.name).toBe('iOS');
    expect(info.device.type).toBe('tablet');
    expect(info.device.model).toBe('iPad');
  });

  it('detects Windows Edge', () => {
    const ua =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0';
    const info = detectDeviceInfo({ ua, platform: 'Win32' }, undefined);
    expect(info.os.name).toBe('Windows');
    expect(info.os.version).toBe('10.0');
    expect(info.browser.name).toBe('Edge');
    expect(info.browser.version).toBe('120.0.0.0');
    expect(info.device.type).toBe('desktop');
  });

  it('detects macOS Safari', () => {
    const ua =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_6) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
    const info = detectDeviceInfo({ ua, platform: 'MacIntel' }, undefined);
    expect(info.os.name).toBe('macOS');
    expect(info.os.version).toBe('13.6');
    expect(info.browser.name).toBe('Safari');
    expect(info.device.type).toBe('desktop');
  });
});

