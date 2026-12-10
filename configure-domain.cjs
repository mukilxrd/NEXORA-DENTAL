const fs = require('node:fs');
const path = require('node:path');
const raw = process.argv[2];
if (!raw) {
  console.error('Usage: node setup/configure-domain.cjs https://your-domain.example');
  process.exit(1);
}
let origin;
try {
  const url = new URL(raw.includes('://') ? raw : 'https://' + raw);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Provide the HTTPS origin only.');
  }
  origin = url.origin;
} catch {
  console.error('Please enter a valid HTTPS domain, without a path, query or credentials.');
  process.exit(1);
}
const root = path.resolve(__dirname, '..');
const pages = [
  {locale:'en', file:'index.html', url:origin+'/'},
  {locale:'sq', file:'sq/index.html', url:origin+'/sq/'},
  {locale:'mk', file:'mk/index.html', url:origin+'/mk/'},
];
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const altLinks = pages.map(page => '<link rel="alternate" hreflang="' + page.locale + '" href="' + escape(page.url) + '" />').join('\n');
for (const page of pages) {
  const file = path.join(root,page.file);
  let html = fs.readFileSync(file,'utf8');
  html = html.replace(/<!-- NEXORA DOMAIN START -->[\s\S]*?<!-- NEXORA DOMAIN END -->\n?/g,'');
  html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"/g, '$1'+origin+'/assets/images/social-preview.jpg"');
  const head = [
    '<!-- NEXORA DOMAIN START -->',
    '<link rel="canonical" href="'+escape(page.url)+'" />',
    '<meta property="og:url" content="'+escape(page.url)+'" />',
    altLinks,
    '<link rel="alternate" hreflang="x-default" href="'+origin+'/" />',
    '<!-- NEXORA DOMAIN END -->'
  ].join('\n');
  html = html.replace('</head>',head+'\n</head>');
  fs.writeFileSync(file,html);
}
const privacy = path.join(root,'privacy.html');
let privacyHTML = fs.readFileSync(privacy,'utf8').replace(/<!-- NEXORA DOMAIN START -->[\s\S]*?<!-- NEXORA DOMAIN END -->\n?/g,'');
privacyHTML=privacyHTML.replace('</head>','<!-- NEXORA DOMAIN START -->\n<link rel="canonical" href="'+origin+'/privacy.html" />\n<!-- NEXORA DOMAIN END -->\n</head>');
fs.writeFileSync(privacy,privacyHTML);
const altXML = pages.map(page=>'<xhtml:link rel="alternate" hreflang="'+page.locale+'" href="'+escape(page.url)+'"/>').join('');
const entries = pages.map(page=>'<url><loc>'+escape(page.url)+'</loc>'+altXML+'<xhtml:link rel="alternate" hreflang="x-default" href="'+origin+'/"/></url>');
entries.push('<url><loc>'+origin+'/privacy.html</loc></url>');
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+entries.join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /setup/\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Configured Nexora for '+origin+' — canonical links, localized alternates, social preview URLs, robots and sitemap.');
