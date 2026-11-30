const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.focus()}});}

/* Use the book's actual title consistently in navigation and calls to action. */
document.querySelectorAll('a[href="https://luffy11223345.systeme.io/system"]').forEach(link=>{
  const label=link.textContent.trim();
  if(label==='The Book'||label==='Book')link.textContent='The Wealth System';
  else if(label==='Get the free ebook'||label==='Explore the book →')link.textContent='Get The Wealth System →';
});

/* Present related reading as a quiet end-of-article panel. */
(function(){
  const article=document.querySelector('.article-body');
  if(!article) return;

  const related={
    'article-budget-irregular-income.html':[['Multiple Income Streams','article-budget-multiple-income-streams.html'],['Cash Flow Calendar','article-cash-flow-calendar.html'],['Zero-Based Budgeting','article-zero-based-budgeting.html'],['Sinking Funds','article-sinking-funds.html']],
    'article-budget-multiple-income-streams.html':[['Budgeting With Irregular Income','article-budget-irregular-income.html'],['Cash Flow Calendar','article-cash-flow-calendar.html'],['Zero-Based Budgeting','article-zero-based-budgeting.html'],['How to Increase Your Earning Power','article-increase-earning-power.html']],
    'article-cash-flow-calendar.html':[['Budgeting With Irregular Income','article-budget-irregular-income.html'],['Multiple Income Streams','article-budget-multiple-income-streams.html'],['Sinking Funds','article-sinking-funds.html'],['Zero-Based Budgeting','article-zero-based-budgeting.html']],
    'article-high-yield-savings-account.html':[['Sinking Funds','article-sinking-funds.html'],['Your Emergency Fund','article-emergency-fund.html'],['Zero-Based Budgeting','article-zero-based-budgeting.html']],
    'article-sinking-funds.html':[['High-Yield Savings Accounts','article-high-yield-savings-account.html'],['Budgeting With Irregular Income','article-budget-irregular-income.html'],['Your Emergency Fund','article-emergency-fund.html']],
    'article-zero-based-budgeting.html':[['The 50/30/20 Rule','article-50-30-20.html'],['Budgeting With Irregular Income','article-budget-irregular-income.html'],['Sinking Funds','article-sinking-funds.html']],

    'article-50-30-20.html':[['Pay Yourself First','article-pay-yourself-first.html'],['The Lifestyle Creep Trap','article-lifestyle-creep.html'],['Your Emergency Fund','article-emergency-fund.html']],
    'article-assets-vs-income.html':[['What Is an Asset?','article-what-is-an-asset.html'],['How to Build Wealth','article-building-wealth.html'],['Pay Yourself First','article-pay-yourself-first.html']],
    'article-building-wealth.html':[['Assets vs Income','article-assets-vs-income.html'],['What Is an Asset?','article-what-is-an-asset.html'],['Increase Your Earning Power','article-increase-earning-power.html']],
    'article-earning-power-vs-salary.html':[['How to Increase Earning Power','article-increase-earning-power.html'],['Assets vs Income','article-assets-vs-income.html'],['How to Build Wealth','article-building-wealth.html']],
    'article-emergency-fund.html':[['Budgeting With Irregular Income','article-budget-irregular-income.html'],['Pay Yourself First','article-pay-yourself-first.html'],['The 50/30/20 Rule','article-50-30-20.html']],
    'article-increase-earning-power.html':[['Earning Power vs Salary','article-earning-power-vs-salary.html'],['Assets vs Income','article-assets-vs-income.html'],['How to Build Wealth','article-building-wealth.html']],
    'article-lifestyle-creep.html':[['The 50/30/20 Rule','article-50-30-20.html'],['Pay Yourself First','article-pay-yourself-first.html'],['Assets vs Income','article-assets-vs-income.html']],
    'article-pay-yourself-first.html':[['Budgeting With Irregular Income','article-budget-irregular-income.html'],['What Is an Asset?','article-what-is-an-asset.html'],['How to Build Wealth','article-building-wealth.html']],
    'article-what-is-an-asset.html':[['Assets vs Income','article-assets-vs-income.html'],['How to Build Wealth','article-building-wealth.html'],['Increase Your Earning Power','article-increase-earning-power.html']]
  };

  article.querySelectorAll('h2').forEach(h=>{if(/^(related systems|related articles|continue reading)$/i.test(h.textContent.trim())) h.remove();});

  const current=(location.pathname.split('/').pop()||'').toLowerCase();
  const items=related[current]||[];
  if(!items.length) return;

  const style=document.createElement('style');
  style.textContent=`
    .related-reading{margin-top:64px;padding:28px 30px 30px;background:#111619;border:1px solid rgba(199,166,106,.35);box-shadow:0 18px 50px rgba(0,0,0,.18)}
    .related-reading h2{font-family:"Playfair Display",serif;font-size:34px;line-height:1.15;margin:0 0 8px;color:#f4f1e9}
    .related-reading p{margin:0 0 18px;color:#a8aaa5;font-size:14px}
    .related-reading-list{display:grid;gap:10px}
    .related-reading-link{display:block;color:#d5d3cc;font-size:15px;line-height:1.45;transition:color .18s,transform .18s}
    .related-reading-link::after{content:" →";color:#c7a66a;font-weight:700}
    .related-reading-link:hover{color:#c7a66a;transform:translateX(3px)}
    .related-reading-link:focus-visible{outline:2px solid #c7a66a;outline-offset:4px}
    .wealth-book-cta{display:block;width:100%;box-sizing:border-box;text-decoration:none!important;color:#f4f1e9!important;margin-top:54px;padding:28px 30px;border:1px solid rgba(199,166,106,.28);background:#0f1416;transition:border-color .18s,background .18s}
    .wealth-book-cta .eyebrow{display:block;margin-bottom:8px}
    .wealth-book-cta h2{font-family:"Playfair Display",serif;font-size:30px;line-height:1.15;margin:0 0 8px;color:#f4f1e9}
    .wealth-book-cta p{color:#a8aaa5;max-width:650px;margin:0 0 17px}
    .wealth-book-cta .wealth-book-link{color:#c7a66a;font-weight:700;font-size:14px;text-decoration:none}
    .wealth-book-cta:hover{border-color:rgba(199,166,106,.5);background:#11181a}
    .wealth-book-cta:hover .wealth-book-link{color:#f4f1e9}
    @media(max-width:520px){.related-reading{margin-top:48px;padding:24px 20px}.related-reading h2{font-size:29px}.related-reading-link{font-size:14px}.wealth-book-cta{margin-top:46px;padding:24px 20px}.wealth-book-cta h2{font-size:26px}}
  `;
  document.head.appendChild(style);

  const cta=article.querySelector('.wealth-book-cta');
  if(cta){const link=cta.querySelector('span:last-child');if(link) link.classList.add('wealth-book-link');}

  const box=document.createElement('section');
  box.className='related-reading';
  box.setAttribute('aria-labelledby','related-reading-title');
  box.innerHTML='<h2 id="related-reading-title">Continue reading</h2><p>Explore the related ideas below and build the bigger picture.</p><div class="related-reading-list"></div>';
  const list=box.querySelector('.related-reading-list');
  items.forEach(([title,href])=>{const a=document.createElement('a');a.className='related-reading-link';a.href=href;a.textContent=title;list.appendChild(a);});
  article.appendChild(box);
})();


// Keep the active navigation item visible and add a consistent reading-time label to article pages.
(function(){
  const currentPath=window.location.pathname;
  document.querySelectorAll('.nav a[href]').forEach(function(link){
    const href=link.getAttribute('href');
    if(!href || /^https?:/i.test(href)) return;
    const linkPath=new URL(href,window.location.href).pathname;
    const isHome=(/\/the-wealth-sage\/$/.test(currentPath) && /\/index\.html$/.test(linkPath));
    if(linkPath===currentPath || isHome) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
})();
(function(){
  const current=(window.location.pathname.split('/').pop()||'').toLowerCase();
  if(!/^article-.+\.html$/.test(current)) return;
  const body=document.querySelector('.article-body');
  const page=document.querySelector('.article-page');
  const meta=page&&page.querySelector('.eyebrow');
  if(!body||!meta||/\b\d+\s*MIN READ\b/i.test(meta.textContent)) return;
  const words=(body.innerText||body.textContent||'').trim().split(/\s+/).filter(Boolean).length;
  const minutes=Math.max(3,Math.ceil(words/220));
  meta.classList.add('article-meta');
  meta.textContent=meta.textContent.trim()+' • '+minutes+' MIN READ';
})();
