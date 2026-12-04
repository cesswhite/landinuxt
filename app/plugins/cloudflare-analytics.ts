export default defineNuxtPlugin(() => {
  if (import.meta.dev) return

  const { cloudflareBeaconToken } = useRuntimeConfig().public
  if (!cloudflareBeaconToken) return

  useHead({
    script: [{
      key: 'cloudflare-web-analytics',
      type: 'module',
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      'data-cf-beacon': JSON.stringify({ token: cloudflareBeaconToken }),
      tagPosition: 'bodyClose',
    }],
  })
})
