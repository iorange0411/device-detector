<template>
  <div class="app">
    <h1>Device Detector 调试页面</h1>

    <section class="section">
      <h2>概览</h2>
      <div class="info-grid">
        <div class="info-item">
          <h3>设备</h3>
          <ul>
            <li>类型: {{ info.device.type }}</li>
            <li>型号: {{ info.device.model }}</li>
          </ul>
        </div>

        <div class="info-item">
          <h3>系统</h3>
          <ul>
            <li>名称: {{ info.os.name }}</li>
            <li>版本: {{ info.os.version }}</li>
            <li>平台: {{ info.platform }}</li>
          </ul>
        </div>

        <div class="info-item">
          <h3>浏览器</h3>
          <ul>
            <li>名称: {{ info.browser.name }}</li>
            <li>版本: {{ info.browser.version }}</li>
          </ul>
        </div>

        <div class="info-item">
          <h3>屏幕</h3>
          <ul>
            <li>宽: {{ info.screen.width }}</li>
            <li>高: {{ info.screen.height }}</li>
            <li>DPR: {{ info.screen.pixelRatio }}</li>
          </ul>
        </div>

        <div class="info-item">
          <h3>网络</h3>
          <ul>
            <li>在线: {{ info.network.online ? "是" : "否" }}</li>
            <li>类型: {{ info.network.type }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>UA</h2>
      <div class="user-agent">{{ info.ua }}</div>
    </section>

    <section class="section">
      <h2>原始数据</h2>
      <pre class="json">{{ pretty }}</pre>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { createDetector, DeviceDetector } from './index';

const info = ref(DeviceDetector.getInfo());

const detector = createDetector({
  listen: true
});

const offChanged = detector.on('deviceChanged', (next) => {
  info.value = next;
});
const offOnline = detector.on('online', (next) => {
  info.value = next;
});
const offOffline = detector.on('offline', (next) => {
  info.value = next;
});

onBeforeUnmount(() => {
  offChanged();
  offOnline();
  offOffline();
  detector.destroy();
});

const pretty = computed(() => JSON.stringify(info.value, null, 2));
</script>

<style>
.app {
  width: 100%;
  box-sizing: border-box;
  max-width: 1200px;
  margin: 0 auto;
  /* padding: 2rem; */
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
}

.section {
  margin-bottom: 3rem;
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.info-item {
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
}

.info-item h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.info-item ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-item li {
  padding: 0.5rem 0;
  color: #666;
  border-bottom: 1px solid #eee;
}

.info-item li:last-child {
  border-bottom: none;
}

.user-agent {
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  word-break: break-all;
  font-family: monospace;
  font-size: 0.9rem;
  color: #666;
}

.json {
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  overflow: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 0.85rem;
  color: #666;
  line-height: 1.35;
}
</style>
