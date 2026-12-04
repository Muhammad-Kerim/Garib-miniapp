import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLaunchPath } from './deepLink.js'

const products = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url)))
const aliases = JSON.parse(readFileSync(new URL('../data/productLinks.json', import.meta.url)))
const path = (search = '', hash = '', webApp, pathname = '/') =>
  getLaunchPath({ pathname, search, hash }, webApp, products, aliases)

assert.equal(path('?tgWebAppStartParam=apple_aden'), '/product/1')
assert.equal(path('?startapp=ixo_mol_col'), '/product/2')
assert.equal(path('', '#tgWebAppStartParam=night_crystal'), '/product/3')
assert.equal(path('', '', { initDataUnsafe: { start_param: 'product_1' } }), '/product/1')
assert.equal(path('?startapp=apple_aden', '', { initDataUnsafe: { start_param: 'night_crystal' } }), '/product/3')
assert.equal(path('', '#tgWebAppData=' + encodeURIComponent('start_param=ixo_mol_col')), '/product/2')
for (const code of ['', 'missing', 'product_999999', '../cart', 'apple aden', '%', 'x'.repeat(513)]) {
  assert.equal(path('?startapp=' + encodeURIComponent(code)), null, code)
}
assert.equal(path(), null)
assert.equal(path('?startapp=apple_aden', '', undefined, '/cart'), null)
assert.equal(path('?startapp=apple_aden', '', undefined, '/product/3'), null)
for (const product of products) {
  assert.equal(path('?startapp=product_' + product.id), '/product/' + product.id)
}
for (const [alias, id] of Object.entries(aliases)) {
  assert.ok(products.some(p => p.id === id), alias)
  assert.match(alias, /^[A-Za-z0-9_-]{1,512}$/)
  assert.equal(path('?startapp=' + alias), '/product/' + id)
}
console.log('Deep links: launch sources, precedence, invalid codes, existing routes and every product passed')
