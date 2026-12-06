(()=>{
'use strict';
const trigger=document.getElementById('open-publications');
const box=document.createElement('dialog');
box.className='publications';box.id='publications';box.setAttribute('aria-labelledby','publications-title');
box.innerHTML='<header><p class="paper-author">VIKTOR HEDERMO</p><h2 id="publications-title">Publiceringar</h2><button type="button" class="paper-close" aria-label="Stäng publiceringslistan">×</button></header>';
const groups=[
['Ad Lucem',[
['Nr 3, 2026','Viktor Hedermo / Poesi','https://www.adlucem.fi/viktor-hedermo-poesi-5/'],
['Nr 4, 2025','Viktor Hedermo / Poesi','https://www.adlucem.fi/viktor-hedermo-poesi-4/'],
['Nr 1, 2025','Viktor Hedermo / Poesi','https://www.adlucem.fi/viktor-hedermo-poesi-3/'],
['Nr 4, 2023','Viktor Hedermo / Poesi','https://www.adlucem.fi/viktor-hedermo-poesi-2/'],
['Nr 3, 2023','Viktor Hedermo / Poesi','https://www.adlucem.fi/viktor-hedermo-poesi/'],
['Nr 4, 2022','Viktor Hedermo / Poesi','https://www.adlucem.fi/1195-2/']]],
['Opulens',[['Augusti 2024','Littestraden: 4 dikter av Viktor Hedermo','https://www.opulens.se/prosa-poesi/littestraden-4-dikter-av-viktor-hedermo/']]],
['Periferi',[
['Nr 16, våren 2026','Periferi 16','https://periferi.eu/produkt/periferi-16/'],
['Nr 12, våren 2024','Periferi 12','https://periferi.eu/produkt/periferi-12/']]]];
for(const [name,entries]of groups){const section=document.createElement('section'),heading=document.createElement('h3'),list=document.createElement('ul');heading.textContent=name;
for(const[date,title,url]of entries){const row=document.createElement('li'),label=document.createElement('span'),link=document.createElement('a');label.className='pub-date';label.textContent=date;link.textContent=title;link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',title+', '+name+', '+date+' (öppnas i ny flik)');row.append(label,link);list.append(row)}
section.append(heading,list);box.append(section)}
const footer=document.createElement('p');footer.className='paper-footer';footer.textContent='9 PUBLICERINGAR · LÄNKAR ÖPPNAS I NY FLIK';box.append(footer);document.body.append(box);
trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','publications');
trigger.addEventListener('click',()=>{box.showModal();box.scrollTop=0});
box.querySelector('.paper-close').addEventListener('click',()=>box.close());
box.addEventListener('close',()=>trigger.focus({preventScroll:true}));
})();
