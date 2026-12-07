(function() {
  const nav = document.getElementById('moduleNav');
  const container = document.getElementById('viewContainer');
  const searchInput = document.getElementById('searchInput');
  const menuToggle = document.getElementById('menuToggle');

  let currentId = 'home';

  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
  });

  function renderNav() {
    nav.innerHTML = '';
    const homeBtn = document.createElement('button');
    homeBtn.textContent = 'Etusivu – Kokonaisuus';
    homeBtn.className = currentId === 'home' ? 'active' : '';
    homeBtn.onclick = () => selectModule('home');
    nav.appendChild(homeBtn);

    const linksBtn = document.createElement('button');
    linksBtn.textContent = 'Ulkoiset linkit moduuleittain';
    linksBtn.className = currentId === 'links' ? 'active' : '';
    linksBtn.onclick = () => selectModule('links');
    nav.appendChild(linksBtn);

    MODULES.forEach(mod => {
      const btn = document.createElement('button');
      btn.textContent = `${mod.code} ${mod.title}`;
      btn.className = currentId === mod.id ? 'active' : '';
      btn.onclick = () => selectModule(mod.id);
      nav.appendChild(btn);
    });
  }

  function selectModule(id) {
    currentId = id;
    window.location.hash = id;
    nav.classList.remove('open');
    renderNav();
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHome() {
    const tiles = MODULES.map(m => `
      <div class="module-tile" data-id="${m.id}">
        <div class="num">Moduuli ${m.code}</div>
        <h3>${m.title}</h3>
        <p>${m.summary}</p>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="card">
        <h1>Liikenneopettajana toimiminen (80 osp)</h1>
        <p>Tämä sivusto kokoaa <strong>Liikenneopetusalan erikoisammattitutkinnon</strong> tutkinnon osan <em>Liikenneopettajana toimiminen (80 osp)</em> oppimateriaalit, tehtävänannot, arviointikriteerit ja ulkoiset lähdelinkit.</p>
        <div class="note">
          <strong>Huomio suorituksista:</strong> Tehtävien palautukset, valinnat ja keskustelut tehdään oppilaitoksen Moodlessa tai OLLIssa ohjeiden mukaisesti.
        </div>
        <h2>Moduulit (${MODULES.length} kpl)</h2>
        <div class="module-grid">${tiles}</div>
      </div>
    `;

    container.querySelectorAll('.module-tile').forEach(el => {
      el.onclick = () => selectModule(el.dataset.id);
    });
  }

  function renderLinks() {
    const rows = EXTERNAL_LINKS.map(l => `
      <tr>
        <td><strong>${l.module}</strong></td>
        <td>${l.activity}</td>
        <td><a href="${l.url}" target="_blank" rel="noopener">${l.text}</a></td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="card">
        <h1>Ulkoiset linkit moduuleittain</h1>
        <p>Kooste oppimateriaaleissa mainituista ePerusteet-, Finlex- ja lähdekirjallisuuslinkeistä.</p>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse;">
            <thead>
              <tr style="background:#f1f5f9; text-align:left;">
                <th style="padding:10px; border:1px solid #cbd5e1;">Moduuli</th>
                <th style="padding:10px; border:1px solid #cbd5e1;">Aktiviteetti</th>
                <th style="padding:10px; border:1px solid #cbd5e1;">Linkki</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderModule(mod) {
    const activitiesHtml = mod.activities.map(act => `
      <article class="activity">
        <span class="activity-meta">${act.type}</span>
        <h2>${act.title}</h2>
        <div>${act.body}</div>
      </article>
    `).join('');

    const filesHtml = mod.files && mod.files.length ? `
      <div class="activity">
        <h3>Liitetiedostot</h3>
        <p class="note">Lisää alkuperäiset PDF- ja Office-tiedostot kansiosta <code>tiedostot/</code> tähän repositorioon, jotta linkit avautuvat suoraan.</p>
        <ul>${mod.files.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="card">
        <div style="font-size:0.85rem; color:var(--muted); font-weight:600;">MODUULI ${mod.code}</div>
        <h1>${mod.title}</h1>
        <div>${mod.intro}</div>
        ${activitiesHtml}
        ${filesHtml}
      </div>
    `;
  }

  function renderSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      renderView();
      return;
    }

    const matches = [];
    MODULES.forEach(mod => {
      if (mod.title.toLowerCase().includes(q) || mod.intro.toLowerCase().includes(q)) {
        matches.push({ mod, title: mod.title, snippet: mod.summary });
      }
      mod.activities.forEach(act => {
        if (act.title.toLowerCase().includes(q) || act.body.toLowerCase().includes(q)) {
          matches.push({ mod, title: `${mod.code} ${mod.title} → ${act.title}`, snippet: act.type });
        }
      });
    });

    container.innerHTML = `
      <div class="card">
        <h1>Hakutulokset: "${query}" (${matches.length} osumaa)</h1>
        ${matches.length === 0 ? '<p>Ei hakutuloksia.</p>' : ''}
        <div class="module-grid">
          ${matches.map(m => `
            <div class="module-tile" data-id="${m.mod.id}">
              <div class="num">Moduuli ${m.mod.code}</div>
              <h3>${m.title}</h3>
              <p>${m.snippet}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.module-tile').forEach(el => {
      el.onclick = () => {
        searchInput.value = '';
        selectModule(el.dataset.id);
      };
    });
  }

  function renderView() {
    if (currentId === 'home') return renderHome();
    if (currentId === 'links') return renderLinks();
    const mod = MODULES.find(m => m.id === currentId);
    if (mod) return renderModule(mod);
    renderHome();
  }

  searchInput.addEventListener('input', (e) => renderSearch(e.target.value));

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) currentId = initialHash;
  renderNav();
  renderView();
})();
