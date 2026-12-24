/* Apartados del curso: Proyectos, Cómic y Juego. Reutiliza recursos y lectores existentes. */
(()=>{'use strict';
 const main=document.querySelector('main.cards'),comic=document.getElementById('comic-card');
 if(!main||!comic)return;
 const course=document.querySelector('h1')?.textContent||'este curso';
 const row=document.querySelector('.annual-row')||document.createElement('section');
 row.classList.add('course-hubs');row.setAttribute('aria-label','Proyectos, Cómic y Juego del curso');
 if(!row.parentNode)main.prepend(row);
 const projectCards=[...main.querySelectorAll('.project-card')];
 const icon='<img src="'+new URL('projects-card-v2.webp',document.currentScript.src).href+'" alt="Proyectos de tecnología: casa de cartón, puente de madera y herramientas" loading="eager">';
 function createCard(id,title,description,art){
  const card=document.createElement('article');card.id=id;card.className='card hub-card';
  card.innerHTML='<button class="card-button hub-opener" type="button" aria-haspopup="dialog" aria-expanded="false"><div class="thumb">'+art+'</div><div class="summary"><span class="num">Recursos del curso</span><h3>'+title+'</h3><p>'+description+'</p><span class="expand-hint">Ver '+title.toLowerCase()+'</span></div></button>';
  return card;
 }
 function makeDialog(id,title){
  const d=document.createElement('dialog');d.id=id;d.className='hub-dialog';d.setAttribute('aria-labelledby',id+'-title');
  d.innerHTML='<header class="hub-dialog-top"><div><span class="num"></span><h2 id="'+id+'-title"></h2></div><button type="button" aria-label="Cerrar '+title.toLowerCase()+'">Cerrar ×</button></header><div class="hub-dialog-body"></div>';
  d.querySelector('.num').textContent=course;d.querySelector('h2').textContent=title;
  document.body.append(d);
  d.querySelector('header button').addEventListener('click',()=>d.close());
  let outsideStart=false;
  const outside=e=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
  d.addEventListener('pointerdown',e=>{outsideStart=e.target===d&&outside(e)});
  d.addEventListener('click',e=>{if(outsideStart&&e.target===d&&outside(e))d.close();outsideStart=false});
  return d;
 }
 function connect(button,dialog){
  button.setAttribute('aria-controls',dialog.id);button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>{button.setAttribute('aria-expanded','true');dialog.showModal();document.body.style.overflow='hidden'});
  dialog.addEventListener('close',()=>{button.setAttribute('aria-expanded','false');document.body.style.overflow=document.querySelector('dialog[open]')?'hidden':'';button.focus({preventScroll:true})});
 }
 const projects=createCard('projects-card','Proyectos','Diseña, construye y consulta los proyectos de este curso.',icon);
 const projectDialog=makeDialog('projectsDialog','Proyectos');
 const body=projectDialog.querySelector('.hub-dialog-body');
 if(projectCards.length){const grid=document.createElement('div');grid.className='project-collection';grid.append(...projectCards);body.append(grid)}
 else{const empty=document.createElement('p');empty.className='hub-empty';empty.textContent='Todavía no hay proyectos incorporados a este curso.';body.append(empty)}
 connect(projects.querySelector('button'),projectDialog);
 projectDialog.addEventListener('close',()=>{const child=document.getElementById('themeDialog');if(child?.open)child.close()});
 row.prepend(projects);row.append(comic);
 let game=document.getElementById('game-card');
 if(game)row.append(game);
 else{
  const gameArt='<svg viewBox="0 0 300 124" aria-hidden="true"><path d="M101 42h98q17 0 23 22l8 24q4 17-11 17-9 0-23-18h-92q-14 18-23 18-15 0-11-17l8-24q6-22 23-22z" fill="#eaf3fb" stroke="#346fa5" stroke-width="3"/><path d="M106 57v27M93 70h27" stroke="#346fa5" stroke-width="5"/><circle cx="187" cy="63" r="5" fill="#df9c46"/><circle cx="204" cy="79" r="5" fill="#16988d"/></svg>';
  game=createCard('game-card','Juego','Este curso todavía no tiene un juego incorporado.',gameArt);row.append(game);
  const gameDialog=makeDialog('courseGameDialog','Juego');
  gameDialog.querySelector('.hub-dialog-body').textContent='El juego de este curso está pendiente de incorporar.';
  connect(game.querySelector('button'),gameDialog);
 }
 // En los cursos sin panel anual previo, el cómic se abre en una ventana propia.
 if(!row.classList.contains('annual-row')){
  const details=document.getElementById('comic-details'),opener=comic.querySelector('[data-toggle-card]');
  const dialog=makeDialog('courseComicDialog','Cómic');
  if(details)dialog.querySelector('.hub-dialog-body').append(details);
  opener.removeAttribute('data-toggle-card');
  // El controlador anterior conserva su listener: este intercepta solo la apertura del cómic.
  opener.addEventListener('click',e=>{e.stopImmediatePropagation();opener.setAttribute('aria-expanded','true');dialog.showModal();document.body.style.overflow='hidden'},true);
  opener.setAttribute('aria-controls',dialog.id);opener.setAttribute('aria-haspopup','dialog');
  dialog.addEventListener('close',()=>{opener.setAttribute('aria-expanded','false');document.body.style.overflow=document.querySelector('dialog[open]')?'hidden':'';opener.focus({preventScroll:true})});
 }
 const comicTitle=comic.querySelector('.summary h3'),comicLabel=comic.querySelector('.summary .num');
 if(comicTitle){const name=comicTitle.textContent;comicTitle.textContent='Cómic';if(comicLabel)comicLabel.textContent=name}
 const gameTitle=game.querySelector('.summary h3'),gameLabel=game.querySelector('.summary .num');
 if(gameTitle){const name=gameTitle.textContent;gameTitle.textContent='Juego';if(gameLabel&&name!=='Juego')gameLabel.textContent=name}
 const heading=main.previousElementSibling?.querySelector('h2');
 if(heading&&/Cómic|temas/.test(heading.textContent))heading.textContent='Proyectos, cómic, juego y temas';
 if(new URLSearchParams(location.search).get('resource')==='proyectos')projects.querySelector('button').click();
})();
