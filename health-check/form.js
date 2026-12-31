/* Signup form. Emails each sign-up to connect@brightclimb.com through Web3Forms, only on the hosts listed in <body data-live="host1 host2">.
   Anywhere else it is a preview: nothing is sent, but the thank-you step still shows. */
(() => {
  const live = (document.body.dataset.live || '').split(/\s+/).includes(location.hostname);
  const q = new URLSearchParams(location.search);

  document.querySelectorAll('form.signup').forEach(form => {
    const input = form.querySelector('input[type=email]');
    const msg = form.querySelector('.msg');
    const btn = form.querySelector('button');
    const label = btn.textContent;
    const say = t => { msg.textContent = t; input.setAttribute('aria-invalid', t ? 'true' : 'false'); };
    input.addEventListener('input', () => say(''));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = input.value.trim();
      if (!email) { say('Enter your email to get the checklist.'); input.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say('That email looks incomplete. Check it and try again.'); input.focus(); return; }

      const bot = form.elements.website.value;
      const data = {
        access_key: '53322744-2d34-462d-a399-147ca3cae29a',   // public by design
        subject: 'New checklist sign-up: ' + email,
        from_name: 'brightclimb.com',
        email,
        source: (q.get('utm_source') || 'direct').slice(0, 60)
      };

      btn.disabled = true; btn.textContent = 'Sending...';
      try {
        if (live && !bot) {
          const r = await fetch(form.action, {
            method: 'POST', body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
          });
          // Trust only the service's "success" field, not the HTTP status.
          const j = await r.json().catch(() => ({}));
          if (!r.ok || String(j.success) !== 'true') throw new Error('signup');
        }
        done();
      } catch (err) {
        // Never hold the checklist back because our form failed.
        say("Your email didn't go through, but the checklist is yours: ");
        const l = document.createElement('a');
        l.href = 'checklist.pdf'; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'open it here';
        msg.append(l, '.');
      } finally {
        btn.disabled = false; btn.textContent = label;
      }
    });
  });

  function done() {
    document.getElementById('thanks').showModal();
  }
})();
