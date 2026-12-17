/* Fills all text from data/invitation-data.json.
   The same text is already written in index.html as a fallback, so the page still works if the JSON can't load. */
(function () {
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var lines = function (el, arr) {
    el.textContent = '';
    arr.forEach(function (t, i) {
      if (i) el.appendChild(document.createElement('br'));
      el.appendChild(document.createTextNode(t));
    });
  };
  fetch('data/invitation-data.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (d.meta && d.meta.pageTitle) document.title = d.meta.pageTitle;
      document.querySelectorAll('[data-t]').forEach(function (el) {
        var v = get(d, el.dataset.t);
        if (v == null) return;
        if (Array.isArray(v)) lines(el, v);
        else if (el.hasAttribute('data-amp')) lines(el, String(v).replace(/\s+/g, ' ').replace(' & ', ' &\n').split('\n'));
        else el.textContent = String(v).replace(/\s+/g, ' ');
      });
      document.querySelectorAll('[data-href]').forEach(function (a) {
        var v = get(d, a.dataset.href); if (v) a.href = v;
      });
      var q = document.getElementById('qr');
      if (q && d.venue && d.venue.qrImageAsset) q.src = d.venue.qrImageAsset;
      var ev = (d.festivities && d.festivities.events) || [];
      document.querySelectorAll('.ev').forEach(function (row, i) {
        var e = ev[i]; if (!e) return;
        if (e.iconAsset) row.querySelector('img.i').src = e.iconAsset;
        row.querySelector('.script').textContent = e.title;
        var s = row.querySelectorAll('.dt span');
        s[0].textContent = e.date; s[1].textContent = e.time;
      });
    })
    .catch(function (err) { console.warn('invitation-data.json not loaded, using text in index.html', err); });
})();
