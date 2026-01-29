import type { DeviceDetectorEventMap, DeviceDetectorEventName } from './types';

type Handler<T extends DeviceDetectorEventName> = DeviceDetectorEventMap[T];

export class Emitter {
  private readonly handlers: Partial<Record<DeviceDetectorEventName, Set<Function>>> = {};

  on<T extends DeviceDetectorEventName>(event: T, handler: Handler<T>) {
    const set = (this.handlers[event] ||= new Set());
    set.add(handler);
    return () => this.off(event, handler);
  }

  off<T extends DeviceDetectorEventName>(event: T, handler: Handler<T>) {
    this.handlers[event]?.delete(handler);
  }

  emit<T extends DeviceDetectorEventName>(event: T, ...args: Parameters<Handler<T>>) {
    const set = this.handlers[event];
    if (!set?.size) return;
    for (const handler of set) (handler as any)(...args);
  }

  clear() {
    for (const key of Object.keys(this.handlers) as DeviceDetectorEventName[]) {
      this.handlers[key]?.clear();
    }
  }
}

