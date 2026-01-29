import { detectDeviceInfo } from './core/detect';
import { Emitter } from './core/emitter';
import type { DeviceDetectorEventMap, DeviceDetectorEventName, DeviceDetectorInfo, DeviceDetectorOptions } from './core/types';

export interface DeviceDetectorInstance {
  getInfo: () => DeviceDetectorInfo;
  detect: () => DeviceDetectorInfo;
  start: () => void;
  stop: () => void;
  on: <T extends DeviceDetectorEventName>(event: T, handler: DeviceDetectorEventMap[T]) => () => void;
  off: <T extends DeviceDetectorEventName>(event: T, handler: DeviceDetectorEventMap[T]) => void;
  destroy: () => void;
}

function getWindow() {
  return typeof window !== 'undefined' ? window : undefined;
}

function safeAddListener(target: any, event: string, handler: any) {
  if (target?.addEventListener) target.addEventListener(event, handler, { passive: true });
}

function safeRemoveListener(target: any, event: string, handler: any) {
  if (target?.removeEventListener) target.removeEventListener(event, handler as any);
}

export function createDetector(options: DeviceDetectorOptions = {}): DeviceDetectorInstance {
  const emitter = new Emitter();
  const rules = options.rules;
  let listening = false;
  let lastInfo: DeviceDetectorInfo | null = null;

  const compute = () => detectDeviceInfo({}, rules);

  const emitIfChanged = (type: 'deviceDetected' | 'deviceChanged' | 'online' | 'offline') => {
    const info = compute();
    const changed =
      !lastInfo ||
      info.os.name !== lastInfo.os.name ||
      info.os.version !== lastInfo.os.version ||
      info.device.type !== lastInfo.device.type ||
      info.device.model !== lastInfo.device.model ||
      info.browser.name !== lastInfo.browser.name ||
      info.browser.version !== lastInfo.browser.version ||
      info.screen.width !== lastInfo.screen.width ||
      info.screen.height !== lastInfo.screen.height ||
      info.screen.pixelRatio !== lastInfo.screen.pixelRatio ||
      info.network.online !== lastInfo.network.online ||
      info.network.type !== lastInfo.network.type;

    lastInfo = info;

    if (type === 'deviceDetected') emitter.emit('deviceDetected', info);
    if (changed) emitter.emit('deviceChanged', info);
    if (type === 'online') emitter.emit('online', info);
    if (type === 'offline') emitter.emit('offline', info);
  };

  const onResize = () => emitIfChanged('deviceChanged');
  const onOnline = () => emitIfChanged('online');
  const onOffline = () => emitIfChanged('offline');

  const start = () => {
    if (listening) return;
    listening = true;
    const win = getWindow();
    safeAddListener(win, 'resize', onResize);
    safeAddListener(win, 'online', onOnline);
    safeAddListener(win, 'offline', onOffline);
  };

  const stop = () => {
    if (!listening) return;
    listening = false;
    const win = getWindow();
    safeRemoveListener(win, 'resize', onResize);
    safeRemoveListener(win, 'online', onOnline);
    safeRemoveListener(win, 'offline', onOffline);
  };

  const instance: DeviceDetectorInstance = {
    getInfo: () => lastInfo ?? compute(),
    detect: () => {
      emitIfChanged(lastInfo ? 'deviceChanged' : 'deviceDetected');
      return lastInfo ?? compute();
    },
    start: () => start(),
    stop: () => stop(),
    on: (event, handler) => emitter.on(event, handler as any),
    off: (event, handler) => emitter.off(event, handler as any),
    destroy: () => {
      stop();
      emitter.clear();
      lastInfo = null;
    }
  };

  if (options.listen) start();
  if (options.detectOnInit ?? true) instance.detect();

  return instance;
}

export const DeviceDetector = {
  init: (options: DeviceDetectorOptions = {}) => createDetector(options),
  detect: (options: DeviceDetectorOptions = {}) => detectDeviceInfo({}, options.rules),
  getInfo: (options: DeviceDetectorOptions = {}) => detectDeviceInfo({}, options.rules)
};
