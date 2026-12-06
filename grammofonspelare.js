(()=>{
  'use strict';
  const opener=document.getElementById('open-gramophone');
  const dialog=document.getElementById('gramophone-player');
  const audio=document.getElementById('suite-audio');
  const list=document.getElementById('suite-chapters');
  const status=document.getElementById('player-status');
  const title=document.getElementById('suite-title');
  const subtitle=document.getElementById('suite-subtitle');
  const choices=[...document.querySelectorAll('[data-suite]')];
  const positions=new Map();
  const chaptersCache=new Map();
  const timestamp=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
  let catalogPromise,activeId=1,revision=0,initialized=false;
  let chapterButtons=[];
  const requested=Number(new URLSearchParams(location.search).get('svit'));
  const initialId=choices.some(button=>Number(button.dataset.suite)===requested)?requested:1;

  async function catalog(){
    if(!catalogPromise){
      catalogPromise=fetch('audio/sviter.json').then(response=>{
        if(!response.ok)throw Error('Catalog unavailable');
        return response.json();
      }).catch(error=>{catalogPromise=null;throw error});
    }
    return catalogPromise;
  }
  async function chapters(suite){
    if(!chaptersCache.has(suite.id)){
      chaptersCache.set(suite.id,fetch(suite.chapters).then(response=>{
        if(!response.ok)throw Error('Chapters unavailable');
        return response.json();
      }).then(data=>{
        if(!Array.isArray(data.chapters))throw Error('Invalid chapters');
        return data;
      }).catch(error=>{chaptersCache.delete(suite.id);throw error}));
    }
    return chaptersCache.get(suite.id);
  }
  function metadata(){
    if(audio.readyState>=1)return Promise.resolve();
    return new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>{cleanup();reject(Error('Audio loading timed out'))},15000);
      function cleanup(){clearTimeout(timeout);audio.removeEventListener('loadedmetadata',ready);audio.removeEventListener('error',failed)}
      function ready(){cleanup();resolve()}
      function failed(){cleanup();reject(Error('Audio unavailable'))}
      audio.addEventListener('loadedmetadata',ready,{once:true});
      audio.addEventListener('error',failed,{once:true});
      audio.preload='metadata';
      audio.load();
    });
  }
  async function playChapter(chapter,version){
    status.textContent='';
    try{
      await metadata();
      if(version!==revision||!dialog.open)return;
      audio.currentTime=chapter.start;
      await audio.play();
    }catch(error){
      if(version===revision&&dialog.open)status.textContent='Kunde inte starta uppspelningen. Försök med spelarens uppspelningsknapp.';
    }
  }
  function markCurrent(){
    let current=-1;
    chapterButtons.forEach((entry,index)=>{if(audio.currentTime>=entry.start)current=index});
    chapterButtons.forEach((entry,index)=>{
      if(index===current)entry.button.setAttribute('aria-current','true');
      else entry.button.removeAttribute('aria-current');
    });
  }
  async function selectSuite(id){
    if(initialized&&id===activeId&&chapterButtons.length&&!audio.error)return;
    if(audio.readyState>=1&&Number.isFinite(audio.currentTime))positions.set(activeId,audio.currentTime);
    audio.pause();
    const version=++revision;
    activeId=id;
    initialized=true;
    choices.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.suite)===id)));
    title.textContent=choices.find(button=>Number(button.dataset.suite)===id)?.textContent||`Svit ${id}`;
    subtitle.textContent='';
    list.replaceChildren();chapterButtons=[];
    list.setAttribute('aria-busy','true');
    status.textContent='Laddar sviten …';
    try{
      const collection=await catalog();
      if(version!==revision)return;
      const suite=collection.suites.find(item=>item.id===id);
      if(!suite)throw Error('Suite unavailable');
      title.textContent=suite.title;
      audio.setAttribute('aria-label',`Spela ${suite.title}`);
      if(audio.getAttribute('src')!==suite.audio||audio.error){
        audio.src=suite.audio;
        const saved=positions.get(id)||0;
        if(saved>0)audio.addEventListener('loadedmetadata',()=>{
          if(version===revision)audio.currentTime=Math.min(saved,Math.max(0,audio.duration-.1));
        },{once:true});
        audio.preload='metadata';audio.load();
      }
      const data=await chapters(suite);
      if(version!==revision)return;
      subtitle.textContent=`${data.chapters.length} dikter · ${timestamp(data.duration)}`;
      for(const chapter of data.chapters){
        const item=document.createElement('li');
        const button=document.createElement('button');button.type='button';
        const label=document.createElement('span');label.textContent=chapter.title;
        if(chapter.author){const author=document.createElement('small');author.className='chapter-author';author.textContent=chapter.author;label.append(author)}
        const time=document.createElement('time');time.textContent=timestamp(chapter.start);
        button.append(label,time);
        button.addEventListener('click',()=>playChapter(chapter,version));
        item.append(button);list.append(item);
        chapterButtons.push({button,start:chapter.start});
      }
      status.textContent='';markCurrent();
    }catch(error){
      if(version===revision)status.textContent='Sviten kunde inte laddas. Välj sviten igen för att försöka på nytt.';
    }finally{
      if(version===revision)list.removeAttribute('aria-busy');
    }
  }
  choices.forEach(button=>button.addEventListener('click',()=>selectSuite(Number(button.dataset.suite))));
  opener.addEventListener('click',()=>{dialog.showModal();if(!initialized)selectSuite(initialId)});
  document.getElementById('close-gramophone').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{audio.pause();opener.focus({preventScroll:true})});
  const ambience=document.getElementById('room-ambience');
  let roomActive=false;
  ambience.volume=.32;

  function syncAmbience(){
    if(!roomActive || (!audio.paused && !audio.ended)){
      ambience.pause();
      return;
    }
    if(ambience.paused)ambience.play().catch(()=>{});
  }
  document.addEventListener('click',syncAmbience,true);
  document.addEventListener('keydown',syncAmbience,true);
  audio.addEventListener('play',syncAmbience);
  audio.addEventListener('pause',syncAmbience);
  audio.addEventListener('ended',syncAmbience);
  window.addEventListener('pageshow',()=>{roomActive=true;syncAmbience()});
  window.addEventListener('pagehide',()=>{roomActive=false;ambience.pause()});
  audio.addEventListener('timeupdate',markCurrent);
  audio.addEventListener('error',()=>{status.textContent='Ljudet kunde inte laddas. Välj sviten igen eller ladda om sidan.'});
})();
