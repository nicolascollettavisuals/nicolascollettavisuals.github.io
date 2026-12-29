{
  // Video: si scaricano solo quando si preme play
  for (const box of document.querySelectorAll('.video')) {
    const nome = box.dataset.v;
    const v = document.createElement('video');
    v.preload = 'none';
    v.playsInline = true;
    v.poster = `img/${nome}.jpg`;
    v.src = `video/${nome}.mp4`;
    v.setAttribute('aria-label', box.dataset.t);
    const b = document.createElement('button');
    b.className = 'play';
    b.type = 'button';
    b.setAttribute('aria-label', 'Guarda ' + box.dataset.t);
    b.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l18 10L4 22z"/></svg></span>';
    b.onclick = () => { b.remove(); v.controls = true; v.play(); v.focus(); };
    v.onplay = () => { for (const o of document.querySelectorAll('.video video')) if (o !== v) o.pause(); };
    box.append(v, b);
  }

  // Foto: [file, larghezza, altezza, descrizione]
  const foto = [
    ['tramonto', 1440, 810, 'Ferrari California sul lungomare al tramonto'],
    ['cavallino', 1200, 1500, 'Cavallino Ferrari nero in primo piano'],
    ['ala-porsche', 1500, 723, 'Alettone Porsche contro il cielo azzurro'],
    ['huracan', 1080, 1350, 'Lamborghini Huracán verde vista dall\'alto'],
    ['m3-verde', 1080, 1350, 'Coda di una BMW M3 Competition verde'],
    ['ferrari-campo', 1500, 812, 'Ferrari Testarossa su una strada sterrata'],
    ['cerchio', 1500, 844, 'Cerchio Ferrari con pinza rossa'],
    ['faro', 1200, 1500, 'Faro acceso nel buio'],
    ['ruota-bmw', 1080, 1616, 'Ruota BMW Individual bagnata dalla pioggia'],
    ['amg', 1440, 960, 'Dettaglio di una Mercedes AMG'],
    ['scarichi', 1500, 1000, 'Fanali posteriori rossi in officina'],
    ['porsche-retro', 1065, 1500, 'Porsche 911 GT3 RS viola vista da dietro'],
    ['mozzo', 1500, 797, 'Mozzo di un cerchio Lamborghini']
  ];
  document.getElementById('muro').innerHTML = foto.map(([f, w, h, t]) =>
    `<img src="img/foto-${f}.jpg" width="${w}" height="${h}" style="--r:${(w / h).toFixed(3)}" alt="${t}" loading="lazy">`).join('');

  // Il video d'apertura si ferma se chi guarda preferisce meno movimento
  const loop = document.getElementById('loop');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { loop.removeAttribute('autoplay'); loop.pause(); }
}
