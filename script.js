function ajouter([depot, nom, texte, site, fond, couleur, bord, police, decos]) {
  const code = `https://github.com/${USER}/${depot}`;
  const li = document.createElement('li');
  const haut = document.createElement('a');
  haut.className = 'jeu';
  haut.href = site ? `https://${USER}.github.io/${depot}/` : code;
  Object.entries({ fond, texte: couleur, bord, police }).forEach(([k, v]) => haut.style.setProperty('--' + k, v));
  decos.split(' ').forEach((d) => {
    const i = document.createElement('i');
    i.className = 'deco';
    i.setAttribute('aria-hidden', 'true');
    i.textContent = d;
    haut.append(i);
  });
  const titre = document.createElement('strong');
  titre.textContent = nom;
  const desc = document.createElement('small');
  desc.textContent = texte;
  // sur le drapeau, une étiquette blanche garde le texte lisible
  if (depot === 'macronouuu') [titre, desc].forEach((e) => { e.style.background = '#fff'; e.style.padding = '0 .5rem'; });
  haut.append(titre, desc);
  li.append(haut);
  if (site) {
    const bas = document.createElement('a');
    bas.className = 'code';
    bas.href = code;
    bas.textContent = 'Voir le code sur GitHub';
    li.append(bas);
  }
  // rangement alphabétique : on insère avant le premier nom qui vient après
  li.dataset.nom = nom;
  const liste = document.getElementById('liste');
  const suivant = [...liste.children].find((x) => nom.localeCompare(x.dataset.nom, 'fr', { sensitivity: 'base' }) < 0);
  liste.insertBefore(li, suivant || null);
}
PROJETS.forEach(ajouter);

// Ajoute tout seul les autres dépôts publics (si GitHub répond)
fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  .then((r) => (r.ok ? r.json() : []))
  .then((depots) => depots
    .filter((d) => !d.fork && d.name.toLowerCase() !== `${USER}.github.io` && d.name !== USER && d.name !== "funlist"
      && !PROJETS.some(([n]) => n === d.name))
    .forEach((d) => ajouter([d.name, d.name, d.description || 'Description', d.has_pages, '#eef0f4', '#111', '#111', 'Fredoka', '🎲 ✨ 🛠️ 🎈'])))
  .catch(() => {});
