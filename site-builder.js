/* Shared renderer: generates index.html from template.html + content.json.
   Works in Node (require) and in the browser (window.SiteBuilder). No dependencies. */
(function (root, factory) {
  const api = { buildSite: factory() };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SiteBuilder = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  return function buildSite(content, template) {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  
  const safeUrl = url => {
    const value = String(url ?? '').trim();
    const absolute = /^(https?:\/\/|mailto:|#)/i.test(value);
    const relative = /^[^/\\:?][^:?]*$/.test(value) && !value.startsWith('//');
    return absolute || relative ? esc(value) : '#';
  };
  
  const dateBlock = (date, note) =>
    `${esc(date)}${note ? `<br><span>${esc(note)}</span>` : ''}`;
  
  const linkTag = (url, text, className = 'inline-link') => url
    ? `<a class="${className}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`
    : '';
  
  const list = items => (items || []).map(item => `<li>${esc(item)}</li>`).join('');
  
  const details = {};
  
  /* Hero */
  const h = content.hero;
  const pdf = safeUrl(content.resumePdf);
  const hero = `    <section class="hero" id="top">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <p class="hero-context">${esc(h.context)}</p>
            <h1>${esc(h.name)}</h1>
            <p class="hero-role">${esc(h.role)}</p>
            <p class="hero-body">${esc(h.body)}</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="${pdf}" download>Download resume (PDF)</a>
              <a class="btn btn-secondary" href="mailto:${esc(content.contact.email)}">Email me</a>
            </div>
            <div class="hero-links">
              <a href="${safeUrl(content.contact.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="${safeUrl(content.contact.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          <div class="hero-portrait">
            <img src="profile.jpg" alt="${esc(h.portraitAlt)}" width="360" height="450">
            <p class="glass portrait-badge">${esc(h.portraitCaption)}</p>
          </div>
        </div>
      </section>`;
  
  /* Facts */
  const facts = `    <div class="facts-wrap">
        <div class="wrap">
          <div class="facts glass">
  ${content.facts.map(f => `          <div class="fact" data-accent="${esc(f.accent)}"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join('\n')}
          </div>
        </div>
      </div>`;
  
  /* About */
  const a = content.about;
  const about = `    <section class="section reveal" id="about" data-accent="rust">
        <div class="wrap">
          <div class="section-head">
            <h2>${esc(a.heading)}</h2>
            <p>${esc(a.aside)}</p>
          </div>
          <div class="about-grid">
  ${a.cards.map(c => `          <article class="about-card glass" data-accent="${esc(c.accent)}">
              <span class="about-kicker">${esc(c.kicker)}</span>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.body)}</p>
            </article>`).join('\n')}
          </div>
          <div class="pill-row" aria-label="Interests">
  ${a.interests.map(i => `          <span>${esc(i)}</span>`).join('\n')}
          </div>
        </div>
      </section>`;
  
  /* Education + experience */
  content.education.forEach((e, i) => {
    const note = e.note ? `<p class="note">${esc(e.note)}</p>` : '';
    details[`edu-${i}`] = {
      accent: 'blue',
      kicker: `Education · ${e.date}${e.dateNote ? ' · ' + e.dateNote : ''}`,
      title: e.title,
      meta: e.meta,
      html: `<p>${esc(e.body)}</p>${note}`
    };
  });
  content.experience.forEach((e, i) => {
    const note = e.note ? `<p class="note">${esc(e.note)}</p>` : '';
    details[`exp-${i}`] = {
      accent: 'rust',
      kicker: `Work experience · ${e.date}${e.dateNote ? ' · ' + e.dateNote : ''}`,
      title: e.title,
      meta: e.meta,
      html: `<p>${esc(e.body)}</p>${note}`
    };
  });
  
  const rowButton = (entry, key) => `          <article class="row">
              <p class="date">${dateBlock(entry.date, entry.dateNote)}</p>
              <button class="row-button" type="button" data-detail="${key}">
                <span class="row-title">${esc(entry.title)}</span>
                <span class="row-meta">${esc(entry.meta)}</span>
                <span class="row-cue">View details</span>
              </button>
            </article>`;
  
  const experience = `    <section class="section reveal" id="experience" data-accent="blue">
        <div class="wrap">
          <div class="section-head">
            <h2>Education &amp; experience</h2>
            <p>Select any entry to see the full details.</p>
          </div>
  
          <h3 class="group-title">Education</h3>
          <div class="ledger">
  ${content.education.map((e, i) => rowButton(e, `edu-${i}`)).join('\n')}
          </div>
  
          <h3 class="group-title">Work experience</h3>
          <div class="ledger">
  ${content.experience.map((e, i) => rowButton(e, `exp-${i}`)).join('\n')}
          </div>
        </div>
      </section>`;
  
  /* Skills */
  const skills = `    <section class="section reveal" id="skills" data-accent="teal">
        <div class="wrap split">
          <div class="section-title"><h2>Skills</h2></div>
          <div class="section-body">
            <div class="skills-list glass">
  ${content.skills.map(s => `            <div class="skill"><span>${esc(s.label)}</span><p>${esc(s.value)}</p></div>`).join('\n')}
            </div>
            <p class="note">${esc(content.skillsNote)}</p>
          </div>
        </div>
      </section>`;
  
  /* Project */
  const p = content.project;
  const d = p.diagram;
  details.project = {
    accent: 'amber',
    kicker: `Selected project · ${p.date}`,
    title: p.title,
    meta: 'Academic group project · Nanyang Polytechnic',
    html: `<p>${esc(p.summary)}</p><h4>My contributions</h4><ul>${list(p.contributions)}</ul><div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div><p class="note"><strong>What I learned:</strong> ${esc(p.learning)}. This is coursework, not professional experience.</p>`
  };
  
  const project = `    <section class="section reveal" id="project" data-accent="amber">
        <div class="wrap">
          <div class="section-head">
            <h2>Selected project</h2>
            <p>${esc(p.aside)}</p>
          </div>
          <div class="feature">
            <div class="feature-copy">
              <p class="date">${esc(p.date)}</p>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary)}</p>
              <div class="stack" aria-label="Technologies used">
  ${p.stack.map(s => `              <span>${esc(s)}</span>`).join('\n')}
              </div>
              <button class="btn btn-secondary feature-btn" type="button" data-detail="project">Open project breakdown</button>
            </div>
            <figure class="flow-card glass">
              <figcaption>${esc(p.diagramCaption)}</figcaption>
              <div class="flow" role="img" aria-label="${esc(d.ariaLabel)}">
                <div class="flow-pair">
                  <div class="flow-node role">${esc(d.roles[0])}</div>
                  <div class="flow-node role">${esc(d.roles[1])}</div>
                </div>
                <div class="flow-line"></div>
                <div class="flow-node">${esc(d.login)}</div>
                <div class="flow-line"></div>
                <div class="flow-node">${esc(d.check)}</div>
                <div class="flow-line"></div>
                <div class="flow-pair">
                  <div class="flow-node outcome">${esc(d.outcomes[0].title)}<br><small>${esc(d.outcomes[0].detail)}</small></div>
                  <div class="flow-node outcome">${esc(d.outcomes[1].title)}<br><small>${esc(d.outcomes[1].detail)}</small></div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </section>`;
  
  /* Leadership */
  content.leadership.forEach((e, i) => {
    const body = e.items?.length
      ? `<ul>${list(e.items)}</ul>`
      : `<p>${esc(e.body || e.title)}</p>`;
    details[`lead-${i}`] = {
      accent: 'amber',
      kicker: e.kicker,
      title: e.title,
      meta: e.meta,
      html: body
    };
  });
  
  const leadership = `    <section class="section reveal" id="leadership" data-accent="amber">
        <div class="wrap">
          <div class="section-head">
            <h2>Leadership &amp; community</h2>
            <p>Select an entry for what I did.</p>
          </div>
          <div class="entries">
  ${content.leadership.map((e, i) => `          <button class="entry" type="button" data-detail="lead-${i}">
              <h3>${esc(e.title)}</h3>
              <p class="meta">${esc(e.cardMeta || e.meta)}</p>
              <span class="row-cue">View details</span>
            </button>`).join('\n')}
          </div>
        </div>
      </section>`;
  
  /* Credentials */
  const c = content.credentials;
  const credentialRow = item => `          <article class="row"><p class="date">${esc(item.date)}</p><div><h4>${esc(item.title)}</h4><p class="meta"><span class="issuer issuer-${esc(item.issuerKey)}">${esc(item.issuer)}</span> ${esc(item.meta)}</p>${linkTag(item.link, item.linkText)}</div></article>`;
  const credentials = `    <section class="section reveal" id="credentials" data-accent="teal">
        <div class="wrap">
          <div class="section-head">
            <h2>Courses &amp; credentials</h2>
            <p>${esc(c.aside)}</p>
          </div>
  
          <h3 class="group-title">Completed courses</h3>
          <div class="ledger">
  ${c.courses.map(credentialRow).join('\n')}
          </div>
  
          <h3 class="group-title">Training badge &amp; participation</h3>
          <div class="ledger">
  ${c.training.map(credentialRow).join('\n')}
          </div>
  
          <h3 class="group-title">Awards &amp; achievements</h3>
          <div class="ledger compact">
  ${c.awards.map(item => `          <article class="row"><p class="date">${esc(item.date)}</p><div><h4>${esc(item.title)}</h4></div></article>`).join('\n')}
          </div>
        </div>
      </section>`;
  
  /* Contact */
  const ct = content.contact;
  const contact = `    <section class="section reveal contact-section" id="contact" data-accent="rust">
        <div class="wrap split">
          <div class="section-title">
            <h2>${esc(ct.heading)}</h2>
          </div>
          <div class="section-body contact-body">
            <p>${esc(ct.intro)}</p>
            <a class="email-link" href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>
            <div class="hero-links">
              <a href="${safeUrl(ct.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="${safeUrl(ct.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="${pdf}" download>Download resume (PDF)</a>
            </div>
            <form class="contact-form glass" id="contact-form">
              <div class="field-row">
                <label for="sender-name">Name<input id="sender-name" name="name" autocomplete="name" maxlength="100" required placeholder="Your name"></label>
                <label for="sender-email">Email<input id="sender-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="you@example.com"></label>
              </div>
              <label for="sender-message">Message<textarea id="sender-message" name="message" rows="4" maxlength="3000" required placeholder="What would you like to talk about?"></textarea></label>
              <button class="btn btn-primary" type="submit">Open email draft</button>
              <p class="note">${esc(ct.formNote)}</p>
            </form>
          </div>
        </div>
      </section>`;
  
  /* Footer */
  const footer = `  <footer class="site-footer">
      <div class="wrap footer-inner">
        <span>${esc(content.footer.identity)}</span>
        <span>${esc(content.footer.updated)}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>`;
  
  const tokens = {
    TITLE: content.meta.title,
    DESCRIPTION: content.meta.description,
    WORDMARK: h.name,
    PDF: pdf,
    HERO: hero,
    FACTS: facts,
    ABOUT: about,
    EXPERIENCE: experience,
    SKILLS: skills,
    PROJECT: project,
    LEADERSHIP: leadership,
    CREDENTIALS: credentials,
    CONTACT: contact,
    FOOTER: footer,
    DETAIL_DATA: JSON.stringify(details).replace(/</g, '\\u003c')
  };
  

    let out = template;
    for (const [key, value] of Object.entries(tokens)) {
      out = out.replaceAll(`{{${key}}}`, value);
    }
    if (/\{\{[A-Z_]+\}\}/.test(out)) {
      throw new Error('Unresolved template token: ' + out.match(/\{\{[A-Z_]+\}\}/)[0]);
    }
    return out;
  };
});
