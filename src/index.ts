export { DeviceDetector, createDetector } from './plugin';
export type {
  DeviceDetectorBrowser,
  DeviceDetectorDevice,
  DeviceDetectorEventMap,
  DeviceDetectorEventName,
  DeviceDetectorInfo,
  DeviceDetectorNetwork,
  DeviceDetectorOptions,
  DeviceDetectorOS,
  DeviceDetectorScreen,
  DetectInput,
  DetectRules,
  DeviceType
} from './core/types';

export { detectDeviceInfo } from './core/detect';

export { getDeviceInfo } from './utils/device';
export type { DeviceInfo } from './utils/device';
