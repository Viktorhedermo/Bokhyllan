(()=>{
  'use strict';
  const scenes={
  "found": {
    "narration": "Fenollar vrider på huvudet. När han svarar är rösten så mörk att man först undrar om den kommer ur grammofonen.",
    "line": "Jaså, där är du. Har Castellví och Vinyoles skickat dig?\n\nJag skulle bara kontrollera en av inläsningarna. Sedan blev jag sittande och lyssnade.",
    "choices": [
      {
        "label": "De letar efter dig. Du är sen till schackpartiet.",
        "next": "late"
      },
      {
        "label": "Vad är det du har läst in?",
        "next": "manuscript"
      },
      {
        "label": "Är det verkligen din röst?",
        "next": "voice"
      },
      {
        "label": "Varför har du läst in engelsk skyttegravslyrik?",
        "next": "junger"
      }
    ]
  },
  "menu": {
    "narration": "Fenollar drar stolen en aning närmare och vänder öronen mot dig.",
    "line": "Du får gärna slå dig ner en stund. Men om någon frågar har du försökt få mig härifrån.",
    "choices": [
      {
        "label": "Hur går det med schackpartiet?",
        "next": "late"
      },
      {
        "label": "Berätta om manuskriptet till Tidsmaskinen.",
        "next": "manuscript"
      },
      {
        "label": "Vi måste tala om din röst.",
        "next": "voice"
      },
      {
        "label": "Berätta om de engelska dikterna.",
        "next": "junger"
      }
    ]
  },
  "late": {
    "narration": "Fenollar rätar på sig. För ett ögonblick ser han ut att tänka resa sig.",
    "line": "Är jag så sen? Castellví brukar hinna flytta en bonde och förklara sina avsikter ganska utförligt innan någon märker att jag saknas.\n\nMen Vinyoles har rätt att bli otålig. Jag lovade att hålla reda på reglerna, och här sitter jag.",
    "choices": [
      {
        "label": "Vad fick dig att glömma tiden?",
        "next": "manuscript"
      },
      {
        "label": "Ska jag säga att jag har hittat dig?",
        "next": "found-again"
      }
    ]
  },
  "found-again": {
    "narration": "Han lägger tassen på stolskanten, men blicken söker sig tillbaka till grammofonen.",
    "line": "Ja, hälsa att jag är återfunnen och att jag kommer. De får gärna börja utan mig, men be dem spara sina tvister tills jag är där.\n\nDet brukar de för övrigt göra även när jag är i tid.",
    "choices": [
      {
        "label": "Jag går tillbaka till schackspelarna.",
        "action": "garden"
      },
      {
        "label": "Först vill jag höra om det du har läst in.",
        "next": "manuscript"
      }
    ]
  },
  "manuscript": {
    "narration": "Fenollar sänker rösten ytterligare, som om han ville berätta en hemlighet.",
    "line": "Jag hittade ett tidigt manuskript till diktsamlingen Tidsmaskinen. Ett sådant där man ännu kan se hur dikterna har arbetat sig fram.\n\nJag började läsa och blev sittande. Sedan prövade jag några rader högt. Till slut hade jag läst in hela urvalet som du kan höra här, i de fem sviterna.",
    "choices": [
      {
        "label": "Varför ville du läsa det högt?",
        "next": "reading"
      },
      {
        "label": "Vad fastnade du för i Tidsmaskinen?",
        "next": "time"
      },
      {
        "label": "Jag vill lyssna på Tidsmaskinen.",
        "action": "suite",
        "suite": 1
      }
    ]
  },
  "reading": {
    "narration": "Han håller ena tassen i luften och väntar ett ögonblick innan han fortsätter.",
    "line": "För pausernas skull, till att börja med. På sidan kan jag rusa vidare utan att märka det. Läser jag högt måste jag stanna och hämta andan.\n\nIbland är det först då jag hör hur en rad hänger ihop med nästa. Eller hur långt det faktiskt är mellan dem.",
    "choices": [
      {
        "label": "Och därför blev du sen?",
        "next": "one-more"
      },
      {
        "label": "Jag vill höra hur det blev.",
        "action": "suite",
        "suite": 1
      }
    ]
  },
  "time": {
    "narration": "Fenollar ser mot fönstret och den mörka gården utanför.",
    "line": "Hur långt bort man kan hamna på bara några rader. Man sitter här, och plötsligt är man i en skog eller vid en strand som försvann för länge sedan.\n\nJag tyckte att ett tidigt manuskript var en bra plats att börja lyssna. Orden hade ännu inte riktigt slagit sig till ro.",
    "choices": [
      {
        "label": "Jag vill lyssna på sviterna.",
        "action": "suite",
        "suite": 1
      },
      {
        "label": "Du verkar fortfarande ha glömt schackpartiet.",
        "next": "one-more"
      }
    ]
  },
  "one-more": {
    "narration": "Fenollar betraktar dig med ett uttryck som nog är avsett att vara strängt.",
    "line": "Jag hade tänkt hinna med båda delarna. Det var uttrycket ”bara en dikt till” som ställde till det.\n\nDu får vara försiktig med det här inne. Jag har redan undersökt saken ganska grundligt.",
    "choices": [
      {
        "label": "Då går jag och talar om var du är.",
        "action": "garden"
      },
      {
        "label": "Bara en fråga till om din röst.",
        "next": "voice"
      }
    ]
  },
  "voice": {
    "narration": "Fenollar ser först på dig, sedan ner på sin lilla bröstkorg.",
    "line": "Ja, det är min. Jag blir också överraskad ibland. Särskilt när jag ber om en ostsmula och det låter som om jag avkunnade en dom.\n\nMan lär sig att tala ganska lågt i ett bibliotek.",
    "choices": [
      {
        "label": "Jag trodde att en så liten mus skulle pipa.",
        "next": "small-voice"
      },
      {
        "label": "Grammofonen måste väl hjälpa till?",
        "next": "gramophone"
      }
    ]
  },
  "small-voice": {
    "narration": "Ena örat rör sig en aning.",
    "line": "Det händer att jag piper också. Om en bok faller från översta hyllan, till exempel. Då har jag sällan tid att välja tonläge.\n\nMen när jag läser vill jag kunna dröja vid orden. Den här rösten passar bra till det.",
    "choices": [
      {
        "label": "Jag vill höra dig läsa.",
        "action": "suite",
        "suite": 1
      },
      {
        "label": "Hur kom de engelska dikterna in i bilden?",
        "next": "junger"
      }
    ]
  },
  "gramophone": {
    "narration": "Fenollar kastar en uppskattande blick på den stora tratten.",
    "line": "Den ger mig förstås lite mer utrymme. Jag tycker om hur rösten får stanna kvar i rummet en stund.\n\nCastellví skulle nog hävda att en sådan tratt även vore till nytta vid schackbrädet. Han anser att hans drag ibland blir missförstådda.",
    "choices": [
      {
        "label": "Låt mig lyssna på uppläsningarna.",
        "action": "suite",
        "suite": 1
      },
      {
        "label": "Dina vänner väntar fortfarande.",
        "next": "found-again"
      }
    ]
  },
  "junger": {
    "narration": "Fenollar blir stilla. När han fortsätter har den skämtsamma tonen lagt sig.",
    "line": "Jag hade just läst Ernst Jüngers I stålstormen. Jag blev fascinerad av själva skyttegravstillvaron: hur man väntar, försöker sova, lyssnar och lär sig leva i gångar alldeles intill andra människor.\n\nSedan sökte jag mig till de engelska dikterna. Jag ville höra fler röster från den världen, och började läsa dem högt.",
    "choices": [
      {
        "label": "Vad var det i dikterna som höll dig kvar?",
        "next": "trenches"
      },
      {
        "label": "Du är ju själv van vid trånga gångar.",
        "next": "tunnels"
      },
      {
        "label": "Jag vill lyssna på Engelsk skyttegravslyrik.",
        "action": "suite",
        "suite": 6
      }
    ]
  },
  "trenches": {
    "narration": "Han låter tassen vila i knät och söker efter orden.",
    "line": "Att en röst kan komma så nära. Jag kan läsa om ett helt krig och ändå ha svårt att föreställa mig en enda människa i det. I en dikt finns plötsligt någon att lyssna till.\n\nDet var därför jag ville göra en egen svit av dem. Låta var och en tala till punkt och lämna lite tystnad mellan rösterna.",
    "choices": [
      {
        "label": "Då vill jag höra den sviten.",
        "action": "suite",
        "suite": 6
      },
      {
        "label": "Det är långt från ett schackparti.",
        "next": "chess"
      }
    ]
  },
  "tunnels": {
    "narration": "Fenollar nickar, men dröjer med svaret.",
    "line": "Ja. Kanske var det därför jag först fastnade för gångarna och skyddsrummen. Jag vet hur mycket det betyder att ha tak tätt över huvudet.\n\nSedan började jag tänka på dem som måste stanna där, även när de ville därifrån. Då blev läsningen svårare att lägga åt sidan.",
    "choices": [
      {
        "label": "Vad hittade du i dikterna?",
        "next": "trenches"
      },
      {
        "label": "Jag vill lyssna på den engelska sviten.",
        "action": "suite",
        "suite": 6
      }
    ]
  },
  "chess": {
    "narration": "Han ser bort mot dörren till gården.",
    "line": "Ja. På vårt bräde kan vi ställa upp pjäserna igen när vi är färdiga. Jag tycker om att veta det.\n\nOch nu borde jag verkligen gå dit. Det vore förargligt om de hann bli överens om reglerna utan mig.",
    "choices": [
      {
        "label": "Jag går tillbaka till dina vänner.",
        "action": "garden"
      },
      {
        "label": "Jag stannar och lyssnar en stund.",
        "action": "suite",
        "suite": 6
      }
    ]
  }
};
  const opener=document.getElementById('talk-fenollar');
  const dialog=document.getElementById('fenollar-conversation');
  if(!opener||!dialog)return;
  const narration=document.getElementById('fenollar-presence');
  const line=document.getElementById('fenollar-line');
  const choices=document.getElementById('fenollar-choices');
  function button(label,action,secondary=false){
    const item=document.createElement('button');item.type='button';item.textContent=label;
    if(secondary)item.className='fenollar-secondary';
    item.addEventListener('click',action);choices.append(item);
  }
  function act(choice){
    if(choice.next){show(choice.next);return}
    if(choice.action==='garden'){location.href='tradgard.html#owl-plane';return}
    if(choice.action==='suite'){
      dialog.close();
      document.getElementById('open-gramophone').click();
      document.querySelector(`[data-suite="${choice.suite}"]`).click();
    }
  }
  function show(key,focus=true){
    const scene=scenes[key];
    narration.textContent=scene.narration;line.textContent=scene.line;
    choices.replaceChildren();
    scene.choices.forEach(choice=>button(choice.label,()=>act(choice)));
    if(key!=='found'&&key!=='menu')button('Fråga om något annat',()=>show('menu'),true);
    button('Avsluta samtalet',()=>dialog.close(),true);
    dialog.scrollTop=0;
    if(focus)choices.firstElementChild?.focus({preventScroll:true});
  }
  opener.addEventListener('click',()=>{show('found',false);dialog.showModal()});
  dialog.querySelector('.fenollar-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))opener.focus({preventScroll:true})});
})();
