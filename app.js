let toastTimer;

const reqMap = {
  's-descoberta': 'R1: Descoberta',
  's-resultats': 'R1: Resultats',
  's-fitxa': 'R1: Fitxa del llibre',
  's-preferencies': 'R1: Preferències',
  's-inici': 'R3: Pausa i continuïtat',
  's-progres': 'R3: Actualitzar progrés',
  's-objectius': 'R3: Objectius',
  's-metriques': 'R3: Mètriques',
};

const navTabScreens = ['s-descoberta','s-resultats','s-fitxa','s-preferencies','s-inici','s-progres','s-objectius','s-metriques'];

function goScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  const tabs = document.querySelectorAll('.nav-tab');
  const idx = navTabScreens.indexOf(id);
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));

  const label = document.getElementById('reqLabel');
  if (label && reqMap[id]) label.textContent = reqMap[id];

  const s = document.getElementById(id);
  if (s) s.scrollTop = 0;
}

function togglePill(el) {
  el.classList.toggle('active');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  m.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 3500);
}

function hideToast() {
  document.getElementById('toast').classList.remove('show');
}

function toggleSpoiler() {
  const cb = document.getElementById('spoilerToggle');
  const txt = document.getElementById('sinopsiText');
  const label = cb.nextElementSibling;
  if (cb.checked) {
    txt.textContent = 'Una distopia on el Gran Germà vigila cada pensament. La llengua, la memòria i la veritat són armes del poder en un món on la realitat mateixa és controlada.';
    label.textContent = '🛡️ Sense spoilers actiu';
  } else {
    txt.textContent = "Winston Smith treballa al Ministeri de la Veritat falsificant registres historics. S'enamora de Julia i junts s'uneixen a l'O'Brien per lluitar contra el Partit. Però tot és una trampa: O'Brien és un agent doble i Winston és torturat fins que finalment estima el Gran Germà.";
    label.textContent = '⚠️ Spoilers activats';
  }
}
