// Launch data selects a public product only; it is never authentication data.
export function getLaunchPath(location, webApp, products, aliases) {
  // Consume launch parameters only at the catalog entry point, never on reload
  // of an existing card/cart or during subsequent React Router navigation.
  if (location.pathname !== '/') return null

  const query = new URLSearchParams(location.search)
  const hash = new URLSearchParams(location.hash.replace(/^#/, ''))
  const initData = new URLSearchParams(hash.get('tgWebAppData') || '')
  const code = webApp?.initDataUnsafe?.start_param
    || query.get('tgWebAppStartParam')
    || hash.get('tgWebAppStartParam')
    || initData.get('start_param')
    || query.get('startapp')

  if (typeof code !== 'string' || !/^[A-Za-z0-9_-]{1,512}$/.test(code)) return null
  const id = /^product_[1-9]\d*$/.test(code)
    ? Number(code.slice(8))
    : Object.hasOwn(aliases, code) ? aliases[code] : null
  return products.some(product => product.id === id) ? `/product/${id}` : null
}
