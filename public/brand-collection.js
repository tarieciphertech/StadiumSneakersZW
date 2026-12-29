const modelImages = {
  nike: {
    "Air Force 1 '07": "https://nikeclprod.vtexassets.com/arquivos/ids/160793/CW2288_111_A_PREM.jpg?v=637654399803530000",
    "Air Max 90": "https://www.nike.qa/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dw8c0c32d1/nk/d0b/2/d/a/6/e/d0b2da6e_42a0_4328_9ea1_89e81c2281bb.jpg",
    "Air Max 95": "https://www.nike.ae/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dw9c290c20/nk/56a/f/f/6/9/3/56aff693_92ec_4e0b_afea_9064e9450c23.png",
    "Air Max 97": "https://www.nike.qa/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dwd2d8d2f7/nk/6b0/1/5/1/4/d/6b01514d_8640_4d63_aa2b_ad859d91525f.png?sh=2000&sm=fit&sw=2000",
    "Dunk Low": "https://imgnike-a.akamaihd.net/1300x1300/08159958A3.jpg",
    "Dunk High": "https://h-o-h.store/cdn/shop/products/image_e786a889-8c97-480e-b7bb-359d8a4d82df.png?v=1681778179&width=1445",
    "Air Jordan 4": "https://trilogymerchph.com/cdn/shop/files/AIR-JORDAN-4-RETRO-WHITE-BLACK-VIVID-SULFUR-AQ9129-101-1_530x%402x.jpg?v=1712990516",
    "Pegasus 41": "https://irunsg.com/cdn/shop/files/main-1110x740.psd-2024-10-18T152520.985_1024x1024.png?v=1729236350"
  }
};

const root = document.getElementById('catalog');
const brand = window.BRAND_CATALOG;
const wa = model => 'https://wa.me/263775248275?text=' + encodeURIComponent(
  'Hello Stadium Sneakers ZW, please confirm availability, sizes, colourways and price for ' + brand.name + ' ' + model + '.'
);

root.innerHTML = brand.models.map((model, index) => {
  const image = modelImages[brand.slug]?.[model];
  const photo = image
    ? '<a class="photo" href="' + wa(model) + '"><img loading="lazy" src="' + image + '" alt="' + brand.name + ' ' + model + ' sneaker"></a>'
    : '<div class="photo photo-placeholder" role="img" aria-label="A verified ' + brand.name + ' ' + model + ' product photo is not available yet"><span>PRODUCT PHOTO<br>BEING VERIFIED</span></div>';

  return '<article class="card">' + photo +
    '<div class="info"><small>MODEL ' + String(index + 1).padStart(2, '0') + '</small>' +
    '<h2>' + model + '</h2><p>Ask about current stock, sizes and colourways.</p>' +
    '<a href="' + wa(model) + '">ENQUIRE ↗</a></div></article>';
}).join('');

document.getElementById('search').addEventListener('input', event => {
  const query = event.target.value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = !card.querySelector('h2').textContent.toLowerCase().includes(query);
  });
});
document.getElementById('enquire-all').href = wa('sneakers');
