/* Pradhan Eye Hospital - shared header, branches and footer */
const PH = {
  nav: [['index','Home'],['about','About'],['doctors','Doctors'],['services','Services'],['gallery','Gallery'],['insurance','Insurance'],['testimonials','Testimonials'],['contact','Contact']],
  branches: [
    { tag:'Main branch', area:'Railway Lines', address:'50, Railway Lines, Dr. M. G. Pradhan Marg, Solapur 413001',
      phones:['9881004304','7058659342'], map:'Pradhan Eye Hospital, Railway Lines, Solapur' },
    { tag:'Second branch', area:'Jule Solapur', address:'Behind K.L.E. English Medium School, near D-Mart, Jule Solapur, Solapur 413004',
      phones:['9881004307'], map:'Pradhan Eye Care, near D-Mart, Jule Solapur, Solapur 413004' }
  ]
};
const phMap = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const phTel = n => `<a href="tel:+91${n}">${n.slice(0,5)} ${n.slice(5)}</a>`;
const phPage = location.pathname.split('/').pop().replace('.html','') || 'index';
const phLinks = () => PH.nav.map(([p,t]) =>
  `<li><a href="./${p}.html"${p===phPage?' aria-current="page"':''}>${t}</a></li>`).join('');

function openMenu(){
  document.documentElement.classList.add('ph-open');
  document.querySelector('.ph-drawer').inert = false;
  document.querySelector('.ph-close').focus();
}
function closeMenu(){
  document.documentElement.classList.remove('ph-open');
  const d = document.querySelector('.ph-drawer');
  if (d) d.inert = true;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

class MyHeader extends HTMLElement{
  connectedCallback(){
    this.innerHTML = `
    <header class="ph-header">
      <a href="./index.html" class="ph-logo"><img src="./images/pradhan-nabh-logo.png" alt="Pradhan Eye Hospital, NABH accredited"></a>
      <nav aria-label="Main"><ul class="ph-nav">${phLinks()}</ul></nav>
      <a class="ph-btn ph-call" href="tel:+919881004304">Call 98810 04304</a>
      <button class="ph-burger" type="button" aria-label="Open menu" onclick="openMenu()"><i></i><i></i><i></i></button>
    </header>
    <div class="ph-shade" onclick="closeMenu()"></div>
    <aside class="ph-drawer" aria-label="Menu" inert>
      <button class="ph-close" type="button" aria-label="Close menu" onclick="closeMenu()">&times;</button>
      <ul>${phLinks()}</ul>
      ${PH.branches.map(b=>`<a class="ph-btn" href="tel:+91${b.phones[0]}">Call ${b.area}</a>`).join('')}
    </aside>`;
    const bar = this.querySelector('.ph-header');
    addEventListener('scroll', () => bar.classList.toggle('is-scrolled', scrollY > 10), {passive:true});
  }
}

class MyBranches extends HTMLElement{
  connectedCallback(){
    this.innerHTML = `
    <div class="ph-branches">
      <h2>Two branches in Solapur</h2>
      <p>Our second branch is now open at Jule Solapur. The main branch at Railway Lines continues as usual.</p>
      <div class="ph-cards">${PH.branches.map(b=>`
        <article>
          <span>${b.tag}</span>
          <h3>${b.area}</h3>
          <address>${b.address}</address>
          <div class="ph-phones">${b.phones.map(phTel).join('')}</div>
          <a class="ph-btn" href="${phMap(b.map)}" target="_blank" rel="noopener">Get directions</a>
        </article>`).join('')}
      </div>
    </div>`;
  }
}

class MyFooter extends HTMLElement{
  connectedCallback(){
    const list = (title, items) => `<div><h4>${title}</h4><ul>${items.map(([h,t])=>`<li><a href="./${h}.html">${t}</a></li>`).join('')}</ul></div>`;
    this.innerHTML = `
    <footer class="ph-footer">
      <div class="ph-wrap ph-grid">
        <div>
          <a href="./index.html" class="ph-flogo"><img src="./images/Pradhan Logo.png" alt="Pradhan Eye Hospital"></a>
          <p>NABH accredited eye care in Solapur since 1984: cataract, LASIK, retina, glaucoma, squint and children’s eye care.</p>
          <p><a href="mailto:pradhaneye@gmail.com">pradhaneye@gmail.com</a></p>
        </div>
        ${list('Services', [['serviceslasik','LASIK surgery'],['servicescataract','Cataract surgery'],['servicessquint','Squint surgery'],['servicesretina','Vitreoretinal surgery']])}
        ${list('Hospital', [['about','About us'],['doctors','Our doctors'],['gallery','Gallery'],['insurance','Insurance'],['contact','Contact and careers']])}
        ${PH.branches.map(b=>`
        <div>
          <h4>${b.area}</h4>
          <address>${b.address}</address>
          <div class="ph-phones">${b.phones.map(phTel).join('')}</div>
          <a class="ph-dir" href="${phMap(b.map)}" target="_blank" rel="noopener">Get directions</a>
        </div>`).join('')}
      </div>
      <div class="ph-wrap ph-legal">
        <p><strong>Disclaimer:</strong> This is not medical advice. Your ophthalmologist will help you decide which procedure and lens suits your eyes. Every patient and eye is different, so experiences vary. All product and company names are trademarks of their respective holders and imply no affiliation or endorsement.</p>
        <p>© ${new Date().getFullYear()} Pradhan Eye Hospital. All rights reserved. Design by <a href="https://www.evolveweb.in/" target="_blank" rel="noopener">Evolve Web Solapur</a></p>
      </div>
    </footer>`;
  }
}
customElements.define('my-header', MyHeader);
customElements.define('my-branches', MyBranches);
customElements.define('my-footer', MyFooter);
