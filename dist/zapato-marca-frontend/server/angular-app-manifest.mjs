
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/shoes"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/brands"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 838, hash: '24c144432d8d0114d936b69652ddbbb93b878e0f21cc981d9afa509e9030985c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1032, hash: '05d86d8cf7e1132a9c983583bc3ea32c33ef6203fd77ec90e618eac28ab0754e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 8433, hash: 'a5477d6db52b18377b47db5b72f3bc475bcae1d79c1e566044196bdecf2bd729', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'shoes/index.html': {size: 17947, hash: '4e10918a6bcc5169af4c06c8f8f82d2b82bd32b3c1c0a79732caa3e3971e7cca', text: () => import('./assets-chunks/shoes_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 10110, hash: '23c0198a042c0d2d92e42e5d503e05317ae97a3fb70278ac21662cf0ffae6b9e', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'brands/index.html': {size: 17235, hash: 'a20cc5cc639a06d5b74ddeda6db20e1edbceaa48d47cf06d4fffd2057b4fba29', text: () => import('./assets-chunks/brands_index_html.mjs').then(m => m.default)},
    'styles-CLQQXD2Q.css': {size: 236, hash: 'qHB1WyILUbA', text: () => import('./assets-chunks/styles-CLQQXD2Q_css.mjs').then(m => m.default)}
  },
};
