(() => {
  'use strict';
  const trigger = document.getElementById('talk-owl');
  const dialog = document.getElementById('owl-conversation');
  const verse = document.getElementById('owl-verse');
  const lesson = document.getElementById('owl-lesson');
  const choices = document.getElementById('owl-choices');
  const plane = document.getElementById('owl-plane');
  const nodes = {
    start: {
      verse: 'Här sitter jag på tegelmur\noch vakar över diktens struktur.\nKom närmre nu, min kära vän,\nså väcker vi versfoten igen.',
      text: 'Jag lyssnar efter rytm, betoning och klang. Vad vill du veta?',
      choices: [['Vad är en versfot?', 'feet'], ['Lär mig om versmått.', 'meters'], ['Berätta om rim och klang.', 'rhyme'], ['Ge mig en liten övning.', 'quiz']]
    },
    feet: {
      verse: 'En liten fot kan bära takt,\nmen trycket ger den egen makt.\nLyssna till vad rösten gör,\nså hör du mer än ögat hör.',
      text: 'En versfot är en liten grupp betonade och obetonade stavelser. Här betyder ˘ obetonad och / betonad. Jamb: ˘ /, troké: / ˘, daktyl: / ˘ ˘, anapest: ˘ ˘ /. Det är mönster i talets betoning – inte bara hur många stavelser raden har.',
      choices: [['Visa jamb och troké.', 'two'], ['Visa daktyl och anapest.', 'three'], ['Hur skanderar man?', 'scan']]
    },
    two: {
      verse: 'En jamb tar sats och stiger opp,\nen troké börjar på sin topp.\nLåt örat pröva, lugnt och lätt,\nså finner tungan själv sitt sätt.',
      text: 'Jamb: ˘ /, som fi-NAL. Troké: / ˘, som SE-ger. Versaler visar den betonade stavelsen. Det är korta ordexempel; i en hel rad behöver du också lyssna på hur orden samspelar.',
      choices: [['Ge mig en hel jambisk rad.', 'example'], ['Visa de trestaviga fötterna.', 'three'], ['Jag vill öva.', 'quiz']]
    },
    three: {
      verse: 'Tre stavelser kan sätta fart,\nmen starten skiljer deras art.\nDen ena faller, en tar sats;\nlägg märke till betoningens plats.',
      text: 'Daktyl: / ˘ ˘, som SE-gra-re. Anapest: ˘ ˘ /, som re-sul-TAT. I svensk vers handlar de här tecknen om betoning. I den antika kvantitativa versen utgår motsvarande fötter från långa och korta stavelser.',
      choices: [['Hur skanderar man?', 'scan'], ['Och vad är en spondé?', 'spondee'], ['Till versmåtten.', 'meters']]
    },
    spondee: {
      verse: 'Två tunga slag får stå i par,\noch båda håller trycket kvar.\nMen låt dem inte bli en lag:\ndet talade språket skiftar slag.',
      text: 'En spondé brukar i betoningsvers beskrivas som / /: två betonade stavelser. Det kan ge tyngd eller bromsa tempot. Hur tydligt båda betonas beror på sammanhang och uppläsning.',
      choices: [['Vad gör en paus?', 'pause'], ['Till versmåtten.', 'meters']]
    },
    scan: {
      verse: 'Läs raden högt och lyssna först,\nlåt inte schemat vara störst.\nNär rösten funnit egen takt,\nkan strecken visa vad den sagt.',
      text: 'Att skandera är att undersöka radens rytmiska mönster. Läs naturligt, markera starka och svaga stavelser och leta sedan efter återkommande grupper. Skilj det tänkta versmåttet från uppläsningens faktiska rytm. Tvinga inte om ordens vanliga betoning för att få ett prydligt schema.',
      choices: [['Visa ett tydligt exempel.', 'example'], ['Måste rytmen alltid vara jämn?', 'variation'], ['Vad gör en paus?', 'pause']]
    },
    example: {
      verse: 'En rad får glöda vid vår eld,\nmed varje fot på plats uppställd.\nMen läs den sedan som ett tal:\nett schema är ett hjälpmedel, inget ideal.',
      text: '”I natt är gården tyst och mörk.”\n\n˘ / | ˘ / | ˘ / | ˘ /\ni NATT | är GÅR | den TYST | och MÖRK\n\nHär kan raden läsas som fyra jamber: jambisk fyrtakt. Lägg märke till att en versfot kan gå över en ordgräns; ”gården” delas mellan två fötter.',
      choices: [['Vad skiljer fot från versmått?', 'meters'], ['Kan mönstret varieras?', 'variation'], ['Låt mig prova själv.', 'quiz']]
    },
    meters: {
      verse: 'En fot är liten, raden lång;\nett versmått ordnar deras gång.\nMen under regel, takt och ton\nskall dikten ha en egen person.',
      text: 'Versfoten är en byggsten. Versmåttet är ett återkommande mönster för raden, ibland också för strofen. Fyrtakt och femtakt anger fyra respektive fem takter. Rim och strofindelning kan dessutom ingå i en versforms regler.',
      choices: [['Blankvers och alexandrin?', 'blank'], ['Vad är hexameter?', 'hexameter'], ['Vad är en sonett?', 'sonnet'], ['Och fri vers?', 'free']]
    },
    blank: {
      verse: 'Fem jamber utan rim får gå,\nsex kan i alexandrinen stå.\nMen räkna inte bort dess liv:\nlåt pausen ge perspektiv.',
      text: 'Blankvers är orimmad jambisk femtakt. Den behöver alltså inte slutrim. En traditionell svensk alexandrin har sex jambiska takter, vanligen parrim och en tydlig mittpaus efter den tredje takten. En extra obetonad slutstavelse kan förekomma.',
      choices: [['Vad är en cesur?', 'pause'], ['Måste rytmen vara jämn?', 'variation'], ['Visa andra versmått.', 'meters']]
    },
    hexameter: {
      verse: 'Sex takter vandrar, rad vid rad,\nsom steg igenom diktens stad.\nMen sex daktyler rakt i led\nger inte hela regeln med.',
      text: 'Hexameter har sex takter. I den klassiska formen kan daktyler på flera platser ersättas av spondéer; den femte takten är vanligen daktyl och den sista är förkortad. Svenska efterbildningar bygger på betoning snarare än antikens stavelselängd. Formen är därför mer än bara sex likadana fötter.',
      choices: [['Förklara daktylen igen.', 'three'], ['Och pauserna?', 'pause'], ['Till versmåtten.', 'meters']]
    },
    sonnet: {
      verse: 'Fjorton rader ger ett hus,\nmed rum för mörker, rum för ljus.\nEn vändning kan ge tanken fart\noch låta allt bli nytt och klart.',
      text: 'En sonett har fjorton rader. Rimordning, strofer och rytm varierar mellan traditioner. En italiensk sonett ordnas ofta i åtta plus sex rader, en engelsk i tre fyrradingar och en avslutande kuplett. En tankevändning, en volta, är ofta viktig. Alla sonetter följer alltså inte samma rimschema.',
      choices: [['Förklara rimscheman.', 'schemes'], ['Vad gör en paus?', 'pause'], ['Hur övar jag mitt skrivande?', 'writing']]
    },
    rhyme: {
      verse: 'Ett rim kan spegla natt i skatt,\nmen bli för lätt om det blir platt.\nLåt klangen hjälpa tanken fram,\nså får din dikt en stadigare stam.',
      text: 'Slutrim bygger på ljudlikhet från den sista betonade vokalen till ordets slut: natt–skatt, ljuset–huset. Stavningen behöver inte vara likadan. Ett rim inne i raden kallas inrim. Rim kan binda samman betydelser, skapa förväntan eller överraska.',
      choices: [['Visa rimscheman.', 'schemes'], ['Allitteration och assonans?', 'sound'], ['Måste poesi rimma?', 'free']]
    },
    schemes: {
      verse: 'När rimmen återkommer i ett led,\nkan små bokstäver följa med.\nDe visar vem som svarar vem\noch hur en strof kan hitta hem.',
      text: 'Varje ny rimklang får en bokstav. AABB är parrim, ABAB korsrim och ABBA omslutande rim. Exempel på korsrim med slutorden natt / hus / skatt / ljus: natt rimmar med skatt, hus med ljus. Schemat beskriver rimmen, inte radens versfötter.',
      choices: [['Vad gör klang utan slutrim?', 'sound'], ['Berätta om sonetten.', 'sonnet'], ['Ge mig en övning.', 'quiz']]
    },
    sound: {
      verse: 'När ljuden möts i samma spår,\nfår orden kraft av det som går.\nMen klang kan också vila still\noch viska det du lyssnar till.',
      text: 'Allitteration upprepar inledande konsonantljud, som ”vinden viskar”. Assonans låter vokalljud återkomma. Konsonans upprepar konsonantljud, även på andra platser. Ljudmönster kan ge samhörighet, friktion eller tempo utan att raden har slutrim.',
      choices: [['Vad gör pauser och radbrytningar?', 'pause'], ['Hur skriver jag friare?', 'free'], ['Ge mig ett skrivråd.', 'writing']]
    },
    pause: {
      verse: 'En paus kan väga mer än prat,\nett mellanrum kan ge format.\nNär meningen går över kanten,\nfår nästa rad ta hand om panten.',
      text: 'En cesur är en tydlig paus inne i en versrad. Enjambement, eller överklivning, uppstår när en mening eller fras fortsätter över radslutet. Då kan läsaren känna både radens gräns och meningens rörelse framåt. Pröva att flytta en radbrytning och lyssna på skillnaden.',
      choices: [['Kan man bryta mot rytmen?', 'variation'], ['Hur skriver jag friare?', 'free'], ['Ge mig ett skrivråd.', 'writing']]
    },
    variation: {
      verse: 'En takt som aldrig byter steg\nkan göra själva vinden feg.\nLåt mönstret möta motstånd då:\nen liten stöt får raden att gå.',
      text: 'Ett versmått är ett grundmönster, inte en order att läsa mekaniskt. Omkastade betoningar, pauser och varierande radslut kan skapa uttryck. Avvikelsen hörs tydligare när ett mönster först har etablerats. Fråga därför både ”vilket mått?” och ”vad gör dikten med måttet?”.',
      choices: [['Tillbaka till skandering.', 'scan'], ['Berätta om fri vers.', 'free'], ['Jag vill skriva själv.', 'writing']]
    },
    free: {
      verse: 'Du får gå fritt från taktens krav\noch ändå höra rytmens hav.\nMen frihet kräver också öra:\nvarje rad skall något göra.',
      text: 'Fri vers följer inte ett genomgående fast versmått. Den kan ändå ha tydlig rytm, återkommande ljud och även rim. Radlängd, pauser, upprepningar och syntax kan bära formen. Poesi måste alltså inte rimma – även om jag, av personlig läggning, gärna gör det.',
      choices: [['Vad kan radbrytningen göra?', 'pause'], ['Ge mig ett skrivråd.', 'writing'], ['Jag vill öva betoning.', 'quiz']]
    },
    quiz: {
      verse: 'Nu prövar vi ett litet ord,\nlångt ovanför vårt stenlagda bord.\nSäg ”seger” högt och känn dess slag:\nvar börjar trycket ta sitt tag?',
      text: 'Ordet SE-ger har en betonad stavelse följd av en obetonad. Vilken versfot motsvarar det?',
      choices: [['Troké: / ˘', 'correct'], ['Jamb: ˘ /', 'retry'], ['Anapest: ˘ ˘ /', 'retry']]
    },
    correct: {
      verse: 'Rätt hört, min vän, där satt ditt svar!\nDu fann det tryck som ordet har.\nFrån starkt till svagt går denna fot;\nnu har din verslära slagit rot.',
      text: 'Ja, troké. SE är betonat och ger obetonat. Jämför med fi-NAL, där betoningen kommer sist: en jamb.',
      choices: [['Visa mig en hel rad.', 'example'], ['Ge mig en skrivövning.', 'writing'], ['Berätta om rim.', 'rhyme']]
    },
    retry: {
      verse: 'Ta om det lugnt och lyssna mer,\njag sitter kvar och tittar ner.\nDet starka kommer först i led;\nlåt nästa stavelse följa med.',
      text: 'SE-ger går stark–svag: / ˘. Det är alltså en troké. Jamben går svag–stark, medan anapesten har tre stavelser: svag–svag–stark. Vi provar gärna igen.',
      choices: [['Jag provar igen.', 'quiz'], ['Förklara versfötterna.', 'feet'], ['Visa mig en hel rad.', 'example']]
    },
    writing: {
      verse: 'Skriv först det ögat faktiskt ser,\nlåt sedan örat be om mer.\nNär orden prövats, rad för rad,\nkan även tystnad bli ett blad.',
      text: 'Prova tre steg: skriv två rader om brasan utan rim. Läs dem högt och markera betoningarna. Gör sedan en ny version med fyra jamber per rad. Jämför vad formen hjälper dig att upptäcka och vad den tvingar bort. Spara gärna båda versionerna.',
      choices: [['Visa en jambisk rad.', 'example'], ['Hur undviker jag nödrim?', 'forced'], ['Vad säger du om jaguaren?', 'jaguar']]
    },
    forced: {
      verse: 'Om tanken offras för ett rim,\nblir språket stelt som torkat lim.\nByt hellre ord och pröva mer,\ntills klangen bär det som du ser.',
      text: 'Ett nödrim märks ofta när ordföljden blir krystad eller ett ord bara finns där för rimklangens skull. Pröva ett annat rimord, byt radslut eller låt bli att rimma. Innehåll och klang bör hjälpa varandra. Och ja – även en uggla får ibland stryka sitt favoritpar.',
      choices: [['Vad säger jaguaren om det?', 'jaguar'], ['Till rim och klang.', 'rhyme'], ['Ge mig en skrivövning.', 'writing']]
    },
    jaguar: {
      verse: 'Han vässar klon och fäller dom,\njag vänder varsamt orden om.\nVi delar smak för noggrannhet,\nmen jag har större tålmodighet.',
      text: 'Jaguaren och jag är ense om att varje ord bör förtjäna sin plats. Men en dikt är inget prov med bara ett rätt svar. Jag hjälper dig gärna att höra möjligheterna innan någon sätter tänderna i resultatet.',
      choices: [['Då börjar vi med grunderna.', 'feet'], ['Lär mig mer om fri vers.', 'free']]
    }
  };

  function show(id, focusChoice = false) {
    const node = nodes[id] || nodes.start;
    verse.textContent = node.verse;
    lesson.textContent = node.text;
    choices.replaceChildren();
    for (const [label, next] of node.choices) {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = label;
      button.addEventListener('click', () => show(next, true));
      choices.append(button);
    }
    if (id !== 'start') {
      const menu = document.createElement('button');
      menu.type = 'button'; menu.className = 'owl-menu'; menu.textContent = 'En annan fråga …';
      menu.addEventListener('click', () => show('start', true)); choices.append(menu);
    }
    if (focusChoice) choices.firstElementChild?.focus({preventScroll: true});
    dialog.scrollTop = 0;
  }
  trigger.addEventListener('click', () => { show('start'); dialog.showModal(); });
  document.getElementById('owl-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus({preventScroll: true}));

  const background = new Image();
  function place() {
    if (!background.naturalWidth) return;
    const scale = Math.max(innerWidth / background.naturalWidth, innerHeight / background.naturalHeight);
    const width = background.naturalWidth * scale, height = background.naturalHeight * scale;
    Object.assign(plane.style, {width: `${width}px`, height: `${height}px`, left: `${(innerWidth-width)/2}px`, top: `${(innerHeight-height)/2}px`});
  }
  background.onload = place;
  background.src = 'bakgard-kvall.png';
  addEventListener('resize', place);
})();
