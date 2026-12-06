(()=>{
  'use strict';
  const personalPoetry = new Map([
    [books.tidsmaskinen, 'tidsmaskinen'],
    [books.detoppna, 'detoppna'],
    [books.klosteroga, 'klosteroga'],
  ]);
  function handles(book){
    if(personalPoetry.has(book)&&!book.blakeSource){
      const prefix=personalPoetry.get(book);
      const source=book.pages.map((page,i)=>{
        const id=prefix+'-'+i;
        if(page.kind!=='poem')return {...page,id};
        const stanzas=[];let stanza=[];
        for(const line of page.lines){
          if(line.trim())stanza.push(line);
          else if(stanza.length){stanzas.push(stanza);stanza=[]}
        }
        if(stanza.length)stanzas.push(stanza);
        // Keep a punctuation-only ending with the preceding stanza, never on its own page.
        if(stanzas.length>1&&stanzas.at(-1).every(line=>/^[\s.!?…]+$/.test(line))){
          const ending=stanzas.pop();stanzas.at(-1).push('',...ending);
        }
        return {...page,id,kind:'blake-poem',stanzas};
      });
      book.blakeEntries=source.filter(p=>p.kind==='section'||p.kind==='blake-poem').map(p=>({id:p.id,title:p.title,section:p.kind==='section'}));
      source.splice(1,0,{kind:'blake-contents',id:prefix+'-contents',title:'Innehåll',entries:book.blakeEntries});
      book.contentsContinued='fortsättning';
      book.blakeSource=source;
    }
    return personalPoetry.has(book)||[books.classic1934,books.classic33863,books.classic6099].includes(book);
  }
  const isBlake=()=>handles(activeBook);
  const originalFill=fillLeaf,originalContents=buildContents,originalNavigate=navigate;
  let measuring=false,resizeTimer;
  function parse(doc,title){
    const labels=new Map([...doc.querySelectorAll('table a[href^="#song"]')].map(a=>[a.getAttribute('href').slice(1),a.textContent.trim()]));
    const source=[{kind:'title',id:'blake-title',title}];
    const entries=[];
    let section='';
    for(const chapter of doc.querySelectorAll('div.chapter')){
      const heading=chapter.querySelector('h2'),anchor=heading?.querySelector('[id^="song"]');
      if(!anchor)continue;
      const id=anchor.id,name=labels.get(id)||heading.textContent.trim();
      const stanzas=[...chapter.querySelectorAll('p.poem')].map(p=>{
        const copy=p.cloneNode(true);
        copy.querySelectorAll('br').forEach(br=>br.replaceWith(doc.createTextNode('\n')));
        return copy.textContent.replace(/\r/g,'').split('\n').map(line=>line.replace(/[ \t]+$/g,'')).filter(line=>line.trim());
      });
      if(!stanzas.length){section=name;source.push({kind:'section',id,title:name});entries.push({id,title:name,section:true});}
      else{source.push({kind:'blake-poem',id,title:name,section,stanzas});entries.push({id,title:name,section:false});}
    }
    if(entries.length!==49||source.filter(p=>p.kind==='blake-poem').length!==47)throw Error('Blakes dikter kunde inte läsas in fullständigt.');
    source.splice(1,0,{kind:'blake-contents',id:'blake-contents',title:'Contents',entries});
    return {title,author:'William Blake',contents:true,blakeSource:source,blakeEntries:entries,pages:source};
  }
  function make(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
  function jump(id){
    const target=activeBook.blakeTargets?.get(id);if(target===undefined)return;
    if(!$('contents').hidden)contents(false);
    navigate(narrow.matches?target:target-target%2,false);
    activeBook.blakeReadingId=id;activeBook.blakeReadingLine=0;
    const heading=[...spread.querySelectorAll('[data-blake-id]')].find(e=>e.dataset.blakeId===id);
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
  }
  function link(entry,number=true){
    const a=make('a',undefined,'blake-toc-link'+(entry.section?' blake-toc-section':''));
    a.href='#blake-'+entry.id;
    a.append(make('span',entry.title));
    const page=activeBook.blakeTargets?.get(entry.id);
    if(number&&(page!==undefined||measuring))a.append(make('span',measuring?'000':String(pageNumber(page)),'blake-toc-number'));
    if(!measuring)a.addEventListener('click',event=>{event.preventDefault();jump(entry.id)});
    return a;
  }
  function paint(target,page,i){
    target.replaceChildren();target.classList.remove('hnefatafl-intro');
    target.setAttribute('aria-label',page?.kind==='title'?'Titelsida':page?.title||'Tom sida');target.scrollTop=0;
    if(!page)return;
    if(page.kind==='title'){
      const box=make('div',undefined,'blake-title');box.append(make('h3',activeBook.title),make('p',activeBook.author));target.append(box);return;
    }
    if(page.kind==='section'){
      const box=make('div',undefined,'blake-section'),h=make('h3',page.title);
      h.dataset.blakeId=page.id;h.id='blake-'+page.id;box.append(h);target.append(box);
    }else if(page.kind==='blake-contents'){
      const body=make('div',undefined,'blake-page-body');
      if(!(page.continued&&(activeBook===books.classic33863||personalPoetry.has(activeBook))))body.append(make('h3',(page.title||'Contents')+(page.continued?' · '+(activeBook.contentsContinued||'continued'):''),'poem-title'));
      const nav=make('nav',undefined,'blake-page-contents');nav.setAttribute('aria-label','Innehållsförteckning');
      page.entries.forEach(entry=>nav.append(link(entry)));body.append(nav);target.append(body);
    }else if(page.kind==='blake-poem'){
      const body=make('div',undefined,'blake-page-body');
      body.append(make('p',page.section,'blake-running'));
      if(!page.continued){
        const h=make('h3',page.title,'poem-title');
        h.dataset.blakeId=page.id;h.id='blake-'+page.id;body.append(h);
      }else if(personalPoetry.has(activeBook)){
        const space=make('div',page.title,'poem-title continuation-heading');
        space.setAttribute('aria-hidden','true');body.append(space);
      }
      body.append(make('p',(page.lines||page.stanzas.flatMap((stanza,j)=>j?['',...stanza]:stanza)).join('\n'),'poem-text'));
      target.append(body);
    }
    target.append(make('div',measuring?'1':String(pageNumber(i)),'folio'));
  }
  function typeset(){
    if(!isBlake()||!reader.open||coverPending)return;
    document.body.classList.add('blake-reading');
    document.body.classList.toggle('classic-poetry-reading',[books.classic6099,books.classic33863].includes(activeBook));
    const source=activeBook.blakeSource;
    const old=activeBook.blakeReadingId?{...source.find(p=>p.id===activeBook.blakeReadingId),sourceLine:activeBook.blakeReadingLine||0}:pages[index];
    const leaf=$('left-page'),style=getComputedStyle(leaf);
    const probe=make('div',undefined,'leaf blake-probe');
    probe.style.cssText=`position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;width:${leaf.clientWidth}px;height:${leaf.clientHeight}px;padding:${style.paddingTop} ${style.paddingRight} ${style.paddingBottom} ${style.paddingLeft};overflow:hidden;`;
    spread.append(probe);measuring=true;
    const fits=page=>{paint(probe,page,0);return probe.scrollHeight<=probe.clientHeight+1};
    const result=[];
    try{
      for(const page of source){
        if(page.kind==='title'||page.kind==='section'){result.push(page);continue}
        if(page.kind==='blake-contents'){
          let chunk={...page,entries:[]};
          for(const entry of page.entries){
            const candidate={...chunk,entries:[...chunk.entries,entry]};
            if(chunk.entries.length&&!fits(candidate)){result.push(chunk);chunk={...page,entries:[entry],continued:true}}
            else chunk=candidate;
          }
          if(chunk.entries.length)result.push(chunk);continue;
        }
        let offset=0,chunk={...page,lines:[],sourceLine:0};delete chunk.stanzas;
        const emit=()=>{while(chunk.lines.at(-1)==='')chunk.lines.pop();if(chunk.lines.length)result.push(chunk);chunk={...chunk,lines:[],continued:true,sourceLine:offset}};
        for(const stanza of page.stanzas){
          let candidate={...chunk,lines:[...chunk.lines,...(chunk.lines.length?['']:[]),...stanza]};
          if(fits(candidate)){chunk=candidate;offset+=stanza.length;continue}
          if(chunk.lines.length)emit();
          candidate={...chunk,lines:[...stanza]};
          if(fits(candidate)){chunk=candidate;offset+=stanza.length;continue}
          for(const line of stanza){
            candidate={...chunk,lines:[...chunk.lines,line]};
            if(chunk.lines.length&&!fits(candidate)){emit();candidate={...chunk,lines:[line]}}
            if(!fits(candidate))throw Error('Läsytan är för liten för en diktrad.');
            chunk=candidate;offset++;
          }
        }
        emit();
      }
      // Every source verse must survive pagination, in the original order.
      for(const poem of source.filter(p=>p.kind==='blake-poem')){
        const before=poem.stanzas.flat().filter(line=>line.trim());
        const after=result.filter(p=>p.id===poem.id).flatMap(p=>p.lines).filter(line=>line.trim());
        if(JSON.stringify(before)!==JSON.stringify(after))throw Error('En diktrad saknas efter sättning.');
      }
      const overflow=result.filter(page=>!fits(page));
      if(overflow.length)throw Error('En boksida ryms inte efter sättningen.');
      reader.dataset.blakePageCount=String(result.length);
      reader.dataset.blakePoemCount=String(source.filter(p=>p.kind==='blake-poem').length);
      reader.dataset.blakeVerseCount=String(source.filter(p=>p.kind==='blake-poem').reduce((sum,p)=>sum+p.stanzas.flat().length,0));
      reader.dataset.blakeOverflowCount=String(overflow.length);
      const targets=new Map();result.forEach((page,i)=>{if(page.id&&!targets.has(page.id))targets.set(page.id,i)});
      activeBook.pages=result;activeBook.blakeTargets=targets;pages=result;
      let next=old?.id?targets.get(old.id)||0:0;
      if(old?.kind==='blake-poem')result.forEach((page,i)=>{if(page.id===old.id&&(page.sourceLine||0)<=(old.sourceLine||0))next=i});
      activeBook.blakeReadingId=old?.id;activeBook.blakeReadingLine=old?.sourceLine||0;
      index=narrow.matches?next:next-next%2;
    }finally{measuring=false;probe.remove()}
    buildContents();
  }
  fillLeaf=function(target,i){
    document.body.classList.toggle('blake-reading',isBlake());
    document.body.classList.toggle('tidsmaskinen-reading',personalPoetry.has(activeBook));
    document.body.classList.toggle('detoppna-reading',activeBook===books.detoppna);
    document.body.classList.toggle('classic-poetry-reading',isBlake()&&[books.classic6099,books.classic33863].includes(activeBook));
    if(!isBlake())return originalFill(target,i);
    paint(target,pages[i],i);
  };
  navigate=function(to,animate=true){
    if(isBlake()){activeBook.blakeReadingId=null;activeBook.blakeReadingLine=null}
    return originalNavigate(to,animate);
  };
  buildContents=function(){
    if(!isBlake())return originalContents();
    document.body.classList.add('blake-reading');
    const list=$('toc-list');list.replaceChildren();
    const titleId=activeBook.blakeSource[0].id;
    const home=make('a','Titelsida','blake-toc-link');home.href='#blake-'+titleId;home.addEventListener('click',event=>{event.preventDefault();jump(titleId)});list.append(home);
    activeBook.blakeEntries.forEach(entry=>list.append(link(entry)));
  };
  reader.addEventListener('close',()=>document.body.classList.remove('blake-reading','classic-poetry-reading','tidsmaskinen-reading','detoppna-reading'));
  window.addEventListener('resize',()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{if(isBlake()&&reader.open&&!coverPending){typeset();render()}},160);
  });
  async function load(id){
    const response=await fetch(`klassiker-${id}-data.json`);
    if(!response.ok)throw Error('Bokens text kunde inte laddas.');
    const model=await response.json();
    if(!model.source?.length||!model.entries?.length)throw Error('Bokens innehåll saknas.');
    return {title:model.title,author:model.author,contents:true,contentsContinued:id===33863?'Fortsetzung':'suite',blakeSource:model.source,blakeEntries:model.entries,pages:model.source};
  }
  window.BlakeReader={parse,typeset,handles,load};
})();
