import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// The @base44/vite-plugin powers Base44 platform features (HMR notifier,
// analytics, visual edit agent) and the `@/` path alias. It works inside the
// Base44 builder, but on external hosts (e.g. Netlify) the static import can
// fail during Vite's config bundling and break the whole build with
// "ReferenceError: base44 is not defined". We load it dynamically and fall back
// to a plain config (with an explicit `@` alias) so external builds succeed.
export default defineConfig(async () => {
  let base44Plugin = null;
  try {
    const base44 = (await import('@base44/vite-plugin')).default;
    base44Plugin = base44({
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true,
    });
  } catch (e) {
    console.warn('[vite.config] @base44/vite-plugin not available — using plain config.', e?.message || e);
  }

  const config = {
    plugins: [react(), ...(base44Plugin ? [base44Plugin] : [])],
  };
  // Only set the `@` alias when the plugin (which normally provides it) is absent,
  // to avoid conflicting with the plugin's own resolver.
  if (!base44Plugin) {
    config.resolve = { alias: { '@': path.resolve(process.cwd(), 'src') } };
  }
  return config;
});