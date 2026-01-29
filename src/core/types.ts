export type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'unknown';

export interface DeviceDetectorOS {
  name: string;
  version: string;
}

export interface DeviceDetectorDevice {
  type: DeviceType;
  model: string;
}

export interface DeviceDetectorBrowser {
  name: string;
  version: string;
}

export interface DeviceDetectorScreen {
  width: number;
  height: number;
  pixelRatio: number;
}

export interface DeviceDetectorNetwork {
  online: boolean;
  type: string;
}

export interface DeviceDetectorInfo {
  os: DeviceDetectorOS;
  device: DeviceDetectorDevice;
  browser: DeviceDetectorBrowser;
  screen: DeviceDetectorScreen;
  network: DeviceDetectorNetwork;
  ua: string;
  userAgent: string;
  platform: string;
}

export interface DetectInput {
  ua?: string;
  platform?: string;
  screen?: { width: number; height: number; pixelRatio?: number };
  online?: boolean;
  connection?: { type?: string; effectiveType?: string };
}

export interface DetectRules {
  deviceType?: Array<{ type: DeviceType; regex: RegExp }>;
  os?: Array<{ name: string; regex: RegExp; version?: (match: RegExpMatchArray) => string }>;
  browser?: Array<{ name: string; regex: RegExp; version?: (match: RegExpMatchArray) => string }>;
  model?: Array<{ model: string; regex: RegExp }>;
}

export interface DeviceDetectorOptions {
  rules?: DetectRules;
  listen?: boolean;
  detectOnInit?: boolean;
}

export type DeviceDetectorEventName = 'deviceDetected' | 'deviceChanged' | 'online' | 'offline';

export type DeviceDetectorEventMap = {
  deviceDetected: (info: DeviceDetectorInfo) => void;
  deviceChanged: (info: DeviceDetectorInfo) => void;
  online: (info: DeviceDetectorInfo) => void;
  offline: (info: DeviceDetectorInfo) => void;
};
