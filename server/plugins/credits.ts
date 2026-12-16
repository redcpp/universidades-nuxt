// Pone el crédito del autor como comentario al inicio del <head> de cada página prerenderizada.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    html.head.unshift('<!-- Diseñado y construido por Diego A (https://diegosaid.com), fundador de Mundo Cognitivo (https://mundocognitivo.com). -->')
  })
})
