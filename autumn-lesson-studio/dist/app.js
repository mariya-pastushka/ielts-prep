'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const photos = {
  pumpkins: 'https://images.unsplash.com/photo-1508361001413-7a9dca21d08a?auto=format&fit=crop&w=800&q=80',
  patch: 'https://images.unsplash.com/photo-1477516561410-f0b5dd8319e4?auto=format&fit=crop&w=700&q=80',
  coffee: 'https://images.pexels.com/photos/14257869/pexels-photo-14257869.jpeg?auto=compress&cs=tinysrgb&w=600'
};
const zones = [
  {id:'welcome', x:100, y:100, title:'A little spooky, a lot of cozy', cls:'welcome-frame', content:`
    <span class="tag">A2+ · PRE-INTERMEDIATE</span><h2>Halloween<br>& autumn<br><em>things.</em></h2><span class="script">a little spooky, a lot of cozy.</span>
    <img class="zone-image" src="${photos.pumpkins}" alt="Glowing Halloween pumpkins" draggable="false">
    <p>Put on your favourite sweater. Make a warm drink.<br>Let’s step into a story with crunchy leaves, candlelight<br>and one very unexpected guest.</p>
    <div class="welcome-footer"><span>60–75 MINUTES · 8 LITTLE CHAPTERS</span><span>THE AUTUMN EDIT / 01</span></div>
    <p>By the end, you can describe an autumn evening, tell a short story and plan a Halloween night with a friend.</p><button class="small-btn" data-jump="warmup">Let’s begin →</button>`},
  {id:'warmup', x:900, y:100, title:'Find your autumn mood', content:`
    <span class="script">01 / settle in</span><h2>Cozy or <em>spooky?</em></h2><p class="lead">Look at the photos. Describe three things you can see.<br>Then choose your kind of autumn evening. · 5–7 min</p>
    <div class="warmup-grid"><figure><img src="${photos.coffee}" alt="A warm drink and autumn leaves" draggable="false"><figcaption>the cozy one</figcaption></figure><figure><img src="${photos.pumpkins}" alt="Glowing jack-o’-lanterns" draggable="false"><figcaption>the spooky one</figcaption></figure></div>
    <ol class="prompt-list"><li>Which photo feels more like you? Why?</li><li>What do you love or dislike about autumn?</li><li>Would you rather watch a scary film or have a quiet night in?</li></ol>
    <div class="phrase-strip"><b>A little help:</b> I can see… · It looks / feels…<br>I’d rather… because… · It reminds me of…</div>
    <textarea rows="2" aria-label="Warm-up notes" placeholder="My autumn mood in three words…"></textarea>`},
  {id:'vocab', x:1700, y:100, title:'Words for the season', content:`
    <span class="script">02 / collect some words</span><h2>The autumn <em>word jar</em></h2><p class="lead">Read the examples. Guess each meaning before opening the hint.<br>Choose three expressions and make them yours. · 8–10 min</p>
    <div class="vocab-grid">${[
      ['cozy','warm, comfortable and relaxing','This café feels cozy on a rainy day.','уютный'],
      ['spooky','a little frightening and mysterious','The empty street looks spooky at night.','жутковатый'],
      ['crunchy leaves','dry leaves that make a sound under your feet','We walked through the crunchy leaves.','хрустящие листья'],
      ['carve a pumpkin','cut a face or a design into a pumpkin','Let’s carve a pumpkin for the party.','вырезать узор на тыкве'],
      ['dress up as','wear clothes to look like someone else','I’m going to dress up as a witch.','нарядиться кем-то'],
      ['a treat','something special and enjoyable to eat','These little cakes are a real treat.','угощение'],
      ['a haunted house','a house where ghosts are said to live','Would you spend a night in a haunted house?','дом с привидениями'],
      ['get goosebumps','have small bumps on your skin from cold or emotion','I get goosebumps when I hear that story.','покрыться мурашками']
    ].map(([word,def,ex,ru])=>`<div class="vocab-item"><b>${word}</b><p>${ex}</p><details><summary>Meaning / подсказка</summary><p>${def}<br><i>${ru}</i></p></details></div>`).join('')}</div>
    <div class="phrase-strip"><b>Try it:</b> “On a spooky evening, I’d like to…”<br>Add a sticky note with your own sentence.</div>`},
  {id:'reading', x:2500, y:100, title:'A story to get lost in', cls:'reading-frame', content:`
    <span class="script">03 / a tiny autumn story</span><h2>The light<br>in the <em>window</em></h2><div class="reading-meta">ORIGINAL SHORT STORY · ABOUT 200 WORDS · 7–8 MIN</div>
    <div class="reading-text"><p>On the last Saturday of October, Mia arrived in a small village to visit her cousin Leo. The air was cold, and <strong>crunchy leaves</strong> covered the road. Every house had a pumpkin by the door — except the old house at the end of the street.</p><p>“Nobody lives there,” Leo said. “People call it the <strong>haunted house</strong>.”</p><p>That evening, they planned a <strong>cozy</strong> night in. They made hot chocolate and began to <strong>carve a pumpkin</strong>. Then Mia noticed a light in the old house. A shadow moved behind the curtain. She got <strong>goosebumps</strong>.</p><p>“Let’s find out,” she whispered.</p><p>They walked across the street. Before they could knock, the door opened. A woman in a purple sweater stood there, holding a tray of warm biscuits.</p><p>“Hello! I’m your new neighbour, Rose. Would you like a <strong>treat</strong>?”</p><p>Behind her, a very large black cat jumped onto the windowsill. That was the mysterious shadow!</p><p>Mia laughed. The house wasn’t haunted after all. It was just an old house with a new story. They stayed for tea, and Rose helped them finish their pumpkin. It was the friendliest <strong>spooky</strong> evening Mia could remember.</p></div>
    <div class="reading-takeaway"><span>“</span><p><b>Read for the big idea first.</b><br>Is this a frightening story, a funny story, or both? Explain your choice.</p></div><div class="phrase-strip">Story map: <b>a new place → a strange light → a surprise → a new friend</b></div><textarea rows="2" aria-label="Your first reaction to the story" placeholder="I think this story is… because…"></textarea>`},
  {id:'practice', x:100, y:1200, title:'Read between the leaves', content:`
    <span class="script">04 / follow the clues</span><h2>A little <em>detective work</em></h2><p class="lead">Return to the story if you need to. Choose an answer, then check your clues. · 8–10 min</p><div id="reading-quiz"></div>
    <h4>Complete the autumn postcard</h4><div class="practice-words">Word bank: <b>cozy · carve · spooky</b></div><div class="cloze">The empty house looked <select aria-label="Postcard gap 1" data-answer="spooky"><option value="">…</option><option>cozy</option><option>carve</option><option>spooky</option></select>.<br>We decided to <select aria-label="Postcard gap 2" data-answer="carve"><option value="">…</option><option>cozy</option><option>carve</option><option>spooky</option></select> a pumpkin.<br>Then we had a <select aria-label="Postcard gap 3" data-answer="cozy"><option value="">…</option><option>cozy</option><option>carve</option><option>spooky</option></select> evening with tea.</div><button class="small-btn" id="check-cloze">Check the postcard</button><p class="feedback" id="cloze-feedback" aria-live="polite"></p>
    <details class="answer-key"><summary>Think a little deeper</summary><p>How did Mia’s feelings change? Find two details in the story. What does “an old house with a new story” mean to you?</p></details>`},
  {id:'listening', x:900, y:1200, title:'A very British Halloween', content:`
    <span class="script">05 / watch & notice</span><h2>Halloween, <em>on screen</em></h2><p class="lead">This is Britain — Halloween · about 4:47 · 10–12 min</p><div class="listen-instructions"><b>First watch:</b> Which Halloween activities do you see?<br><b>Second watch:</b> listen for the details below. Pause or use 0.75× speed if you need to.</div>
    <div class="video-wrap" id="video-wrap"><button class="video-placeholder" id="load-video" aria-label="Загрузить видео This is Britain — Halloween"><span class="play-circle">▶</span><strong>A very British Halloween</strong><small>PLAY THE VIDEO · YOUTUBE</small></button></div><div class="video-meta"><span>Family traditions, costumes & a pumpkin lantern</span><a href="https://www.youtube.com/watch?v=TSsPTSMWoJE" target="_blank" rel="noopener noreferrer">Открыть на YouTube ↗</a></div><div id="listening-quiz"></div><details class="answer-key"><summary>If the video won’t play</summary><p>Открой видео по ссылке выше. YouTube может ограничивать встроенное воспроизведение. Если ролик недоступен и там, обсуди с партнёром: which traditions would you try? Тест лучше пройти позже по видео.</p></details>`},
  {id:'speaking', x:1700, y:1200, title:'Good conversations happen here', cls:'speaking-frame', content:`
    <span class="script">06 / let’s talk about it</span><h2>Stay in.<br><em>Speak out.</em></h2><p class="lead">Take turns. Speak for a minute, then ask your partner a follow-up question. · 10–12 min</p><img class="speaking-photo" src="${photos.coffee}" alt="A cozy autumn morning" draggable="false">
    <div class="discussion-card"><span class="card-count" id="speaking-count">CONVERSATION CARD 01 / 06</span><p id="speaking-prompt"></p></div><div class="speaking-controls"><button class="small-btn" id="next-prompt">Another card ↻</button><button class="small-btn" id="timer-button">Start 60s</button><span class="timer" id="timer" aria-live="off">1:00</span></div>
    <div class="phrase-strip"><b>Keep it going:</b> What about you? · Why do you think so?<br>That sounds… · I agree, but… · I’d choose… because…</div><div class="speaking-task"><h4>Your mission: plan a Halloween evening</h4><p>You have £30 and two friends. Agree on <b>a place, food, an activity and costumes</b>. One friend loves scary things; the other doesn’t. Find a plan that works for everyone.</p></div><textarea rows="2" aria-label="Your Halloween plan" placeholder="Our plan: We’re going to…"></textarea>`},
  {id:'writing', x:2500, y:1200, title:'Leave a little story behind', content:`
    <span class="script">07 / a note to a friend</span><h2>Postcards<br>from <em>October</em></h2><p class="lead">Write 60–80 words. Invite a friend to your ideal autumn or Halloween evening. · 8–10 min</p><p class="writing-prompt">Where will you meet? What are you going to do?<br>What should your friend bring?</p><div class="phrase-strip"><b>Dear… / Hey…</b><br>Would you like to…? · We’re going to…<br>You can bring… · I can’t wait to… · See you soon!</div><textarea class="writing-box" id="writing" aria-label="Your autumn invitation" placeholder="Hey…" spellcheck="true"></textarea><div class="word-counter"><span id="word-count" aria-live="polite">0 words</span><span>YOUR LITTLE GOAL: 60–80 WORDS</span></div><div class="checklist"><label><input type="checkbox">I included a place and a time.</label><label><input type="checkbox">I explained the plan.</label><label><input type="checkbox">I used 3 new expressions.</label><label><input type="checkbox">I checked my spelling.</label></div>
    <details class="answer-key"><summary>A little inspiration · model answer</summary><p>Hey Alex! Would you like to come to my house on Saturday at six? We’re going to have a cozy Halloween evening. First, we can carve a pumpkin and make some hot chocolate. Then we’re going to watch a spooky film, but nothing too scary! You can bring your favourite snacks and a warm sweater. I’ll make some biscuits for us. I can’t wait to see you! Mia</p></details><div class="exit-note"><b>Before you go…</b> Say one new word, one thing you enjoyed, and one question you still have. <span class="script">you did a lovely thing today.</span></div>`}
];
const quizData = {
  reading: [
    {q:'Why did Mia come to the village?',o:['To visit her cousin','To buy an old house','To go to school'],a:0,e:'The first sentence tells us Mia was visiting Leo, her cousin.'},
    {q:'What made the shadow in the window?',o:['A ghost','A black cat','A pumpkin'],a:1,e:'Rose’s large black cat jumped onto the windowsill.'},
    {q:'How did the evening end?',o:['Mia ran home','They called the police','They stayed for tea'],a:2,e:'Mia and Leo stayed for tea, and Rose helped with the pumpkin.'}
  ],
  listening: [
    {q:'1. When is Halloween?',o:['5 November','31 October','25 December'],a:1,e:'Halloween is on 31 October.'},
    {q:'2. What is Sally making at the beginning?',o:['A pumpkin lantern','A birthday cake','A paper bat'],a:0,e:'Sally is making a pumpkin lantern in the kitchen.'},
    {q:'3. What does Sally dress up as?',o:['A witch','A cat','A ghost'],a:2,e:'Sally uses a white sheet and a mask for her ghost costume.'},
    {q:'4. Which game do the children play?',o:['Musical chairs','Apple bobbing','Hide-and-seek'],a:1,e:'They play apple bobbing: trying to pick up apples with their mouths.'}
  ]
};
function quizHTML(type){return `<form class="quiz" data-quiz="${type}">${quizData[type].map((q,i)=>`<fieldset class="question"><legend>${q.q}</legend><div class="choices">${q.o.map((o,j)=>`<label><input type="radio" name="${type}-${i}" value="${j}">${o}</label>`).join('')}</div><p class="feedback" hidden></p></fieldset>`).join('')}<div class="quiz-actions"><button class="small-btn wine-btn" type="submit">Check answers</button><button class="small-btn" type="reset">Try again</button><span class="quiz-score" aria-live="polite"></span></div></form>`;}
const lessonRoot = $('#lesson-elements');
const svgNS='http://www.w3.org/2000/svg';
const makeGroup=(root,tag='div')=>{const el=tag==='g'?document.createElementNS(svgNS,tag):document.createElement(tag);root.append(el);return el;};
const modules={
  halloween:{zones,focus:'welcome',title:'Halloween & autumn things',meta:'A2+ · Pre-Intermediate · 60–75 min',nav:['Start here','Warm-up','Vocabulary','Reading','Practice','Listening','Speaking','Writing'],opener:'#open-lesson'},
  [fashionSlug]:{zones:fashionZones,focus:'fashion-welcome',title:'Fashion across generations',meta:`A2+ · IELTS Foundation · ${fashionSlug}`,nav:['Style files',...fashionLessons.map(l=>l.name)],opener:'#open-fashion'},
  [tripSlug]:{zones:tripZones,focus:'trip-start',title:'Little trips, lasting stories',meta:'A2 · Past Simple · Lessons 6–7',nav:tripNav,opener:'#open-trip'},
  [toeflSlug]:{zones:toeflZones,focus:'toefl-0',title:'The quiet campus',meta:'TOEFL iBT 2026 · Reading · Listening · Speaking',nav:toeflNav,opener:'#open-toefl'},
  [eventSlug]:{zones:eventZones,focus:'event-0',title:'An unexpected little moment',meta:'A2 · IELTS Foundation · Lesson 8',nav:eventNav,opener:'#open-event'},
  [storySlug]:{zones:storyZones,focus:'story-0',title:'A story worth telling',meta:'A2+ / B1 · IELTS Foundation · Lesson 10',nav:storyNav,opener:'#open-story'},
  [childhoodSlug]:{zones:childhoodZones,focus:'childhood-0',title:'Back then, these days',meta:'A2+ / B1 · IELTS Foundation · Lesson 9',nav:childhoodNav,opener:'#open-childhood'},
  [appleSlug]:{zones:appleZones,focus:'apple-start',title:'The economics of Apple',meta:'Intermediate · IELTS 7.0 target · 30 min',nav:appleNav,opener:'#open-apple'}
};
for(const board of Object.values(modules)){
  board.content=makeGroup(lessonRoot);board.notes=makeGroup($('#user-elements'));board.ink=makeGroup($('#ink-layer'),'g');board.history=[];
  board.zones.forEach((z,i)=>{let el=document.createElement('article');el.className=`frame ${z.cls||''}`;el.id=`zone-${z.id}`;el.dataset.zone=z.id;el.style.left=z.x+'px';el.style.top=z.y+'px';el.innerHTML=`<div class="frame-handle" data-drag><span>${String(i).padStart(2,'0')}</span>${z.title}<span class="grip" aria-hidden="true">⠿</span></div>${z.content}`;board.content.append(el);});
}
const fashionMedia=setupFashion(modules[fashionSlug].content);
const tripMedia=setupFashion(modules[tripSlug].content);
const toeflMedia=setupToefl(modules[toeflSlug].content);
const toeflVideo=setupFashion(modules[toeflSlug].content);
const eventMedia=setupFashion(modules[eventSlug].content);
const eventExtra=setupEvent(modules[eventSlug].content);
const childhoodMedia=setupFashion(modules[childhoodSlug].content);
const childhoodExtra=setupChildhood(modules[childhoodSlug].content);
const storyMedia=setupFashion(modules[storySlug].content);
const storyExtra=setupChildhood(modules[storySlug].content);
const appleBoard=setupAppleBoard(modules[appleSlug].content);
$('#reading-quiz').innerHTML=quizHTML('reading');$('#listening-quiz').innerHTML=quizHTML('listening');
const halloweenVideo=$('#load-video').cloneNode(true);
const viewport=$('#viewport'),world=$('#world'),app=$('#board-app');
const grid=document.createElement('div');grid.className='canvas-grid';grid.setAttribute('aria-hidden','true');viewport.prepend(grid);
const zoomLabel=$('#zoom-label'),canvasHint=$('#canvas-hint');
const state={x:0,y:0,s:1,tool:'hand',space:false,active:false,history:[],serial:0,drag:null,pointers:new Map(),pinch:null,board:null,zone:null};
const boardNav=$('.board-nav'),fashionSwitch=$('#fashion-switch'),mapButton=$('#minimap'), mapSvg=document.createElementNS(svgNS,'svg');
const mapCanvas=document.createElementNS(svgNS,'g'),mapView=document.createElementNS(svgNS,'rect');
mapSvg.setAttribute('aria-hidden','true');mapView.setAttribute('class','map-view');mapSvg.append(mapCanvas,mapView);mapButton.replaceChildren(mapSvg,Object.assign(document.createElement('small'),{textContent:'Карта доски'}));
mapButton.setAttribute('aria-label','Карта доски: перейти к области');
let canvasWidth=1,canvasHeight=1,paintFrame=0;
let toastTimeout, timerInterval=null, seconds=60, promptIndex=0;
const prompts=[
  'Describe your perfect autumn day. Where are you, and who is with you?',
  'Would you spend one night in a “haunted” house for £100? Why or why not?',
  'Tell your partner about a time something surprised you. What happened?',
  'Choose a costume using only things in your room. What would you wear?',
  'Is Halloween more fun for children or adults? Give two reasons.',
  'Would you rather live somewhere with autumn all year, or with summer all year?'
];
function updatePrompt(){$('#speaking-prompt').textContent=prompts[promptIndex];$('#speaking-count').textContent=`CONVERSATION CARD ${String(promptIndex+1).padStart(2,'0')} / 06`;}
updatePrompt();
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('#toast').hidden=true,3200);}
function svgAttrs(el,values){Object.entries(values).forEach(([k,v])=>el.setAttribute(k,v));}
function measureCanvas(){canvasWidth=viewport.clientWidth||1;canvasHeight=viewport.clientHeight||1;}
function visibleCards(){return state.board?[...state.board.content.children,...state.board.notes.children]:[];}
function cardRects(cards){return cards.map(card=>({x:parseFloat(card.style.left),y:parseFloat(card.style.top),width:card.offsetWidth,height:card.offsetHeight,id:card.dataset.zone||''}));}
function bounds(rects){const x=Math.min(...rects.map(r=>r.x))-65,y=Math.min(...rects.map(r=>r.y))-65;return {x,y,width:Math.max(...rects.map(r=>r.x+r.width))-x+65,height:Math.max(...rects.map(r=>r.y+r.height))-y+65};}
function updateMap(){const rects=cardRects(visibleCards());if(!rects.length)return;const b=bounds(rects);mapSvg.setAttribute('viewBox',`${b.x} ${b.y} ${b.width} ${b.height}`);mapCanvas.replaceChildren(...rects.map((r,i)=>{const el=document.createElementNS(svgNS,'rect');svgAttrs(el,{x:r.x,y:r.y,width:r.width,height:r.height,rx:20,class:i===0?'map-cover':r.id===state.zone?'map-selected':r.id?'map-card':'map-note'});return el;}));}
function paint(){if(paintFrame)return;paintFrame=requestAnimationFrame(()=>{
  paintFrame=0;if(!state.active)return;const {x,y,s}=state;
  world.style.transform=`translate3d(${x}px,${y}px,0) scale(${s})`;const label=Math.round(s*100)+'%';if(zoomLabel.textContent!==label)zoomLabel.textContent=label;
  const dot=Math.max(4,22*s),size=`${dot}px ${dot}px`;if(grid.style.backgroundSize!==size)grid.style.backgroundSize=size;grid.style.transform=`translate3d(${x%dot}px,${y%dot}px,0)`;
  svgAttrs(mapView,{x:-x/s,y:-y/s,width:canvasWidth/s,height:canvasHeight/s});
});}
function zoomAt(next,px=canvasWidth/2,py=canvasHeight/2){next=Math.max(.035,Math.min(2,next));const ratio=next/state.s;state.x=px-(px-state.x)*ratio;state.y=py-(py-state.y)*ratio;state.s=next;paint();}
function selectZone(id){state.zone=id;const group=id?.replace(/-lab$/,'');fashionSwitch.hidden=!/^fashion-\d$/.test(group||'');const isLab=!!id?.endsWith('-lab');fashionSwitch.textContent=isLab?'Grammar ↑':'Practice ↓';fashionSwitch.dataset.jump=isLab?group:group+'-lab';$$('[data-go]',boardNav).forEach(b=>{const selected=b.dataset.go===group;b.classList.toggle('selected',selected);b.setAttribute('aria-current',selected?'step':'false');if(selected){const pos=b.getBoundingClientRect(),bar=boardNav.getBoundingClientRect();if(pos.left<bar.left||pos.right>bar.right)boardNav.scrollLeft+=pos.left-bar.left-12;}});}
function goTo(id){const zone=$('#zone-'+id,state.board?.content||lessonRoot);if(!zone)return;measureCanvas();const x=parseFloat(zone.style.left),y=parseFloat(zone.style.top),w=zone.offsetWidth,mobile=canvasWidth<=760,sidebar=mobile?54:0;state.s=Math.max(.22,Math.min(1,(canvasWidth-(mobile?66:135))/w));state.x=sidebar+(canvasWidth-sidebar-w*state.s)/2-x*state.s;state.y=30-y*state.s;selectZone(id);updateMap();paint();}
function fitBoard(){const rects=cardRects(visibleCards());if(!rects.length)return;measureCanvas();const b=bounds(rects),margin=canvasWidth<=760?68:135;state.s=Math.max(.035,Math.min((canvasWidth-margin)/b.width,(canvasHeight-94)/b.height));state.x=(canvasWidth-b.width*state.s)/2-b.x*state.s;state.y=(canvasHeight-b.height*state.s)/2-b.y*state.s;selectZone(null);updateMap();paint();}
function setTool(tool){state.tool=tool;$$('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));viewport.classList.toggle('pen',tool==='pen');}
const halloweenNav=modules.halloween.zones.map(z=>z.id),fashionNav=['fashion-welcome',...fashionLessons.map((_,i)=>`fashion-${i+1}`)];
function stopVideos(){if($('#video-wrap iframe'))$('#video-wrap').replaceChildren(halloweenVideo.cloneNode(true));fashionMedia.stopVideo();tripMedia.stopVideo();toeflMedia.stop();toeflVideo.stopVideo();eventMedia.stopVideo();eventExtra.stop();childhoodMedia.stopVideo();childhoodExtra.stop();storyMedia.stopVideo();storyExtra.stop();appleBoard.stop();}
function openBoard(id){
  const board=modules[id];if(!board||state.active&&state.board===board)return;
  if(state.active)stopVideos();state.active=true;state.board=board;state.history=board.history;
  for(const other of Object.values(modules)){other.content.hidden=other!==board;other.notes.hidden=other!==board;other.ink.style.display=other===board?'':'none';}
  app.classList.toggle('fashion-board',id!== 'halloween');app.classList.toggle('trip-board',id===tripSlug);$('#connections').style.display=id==='halloween'?'':'none';
  app.classList.toggle('event-board',id===eventSlug);app.classList.toggle('ch-board',id===childhoodSlug||id===storySlug);
  app.classList.toggle('story-board',id===storySlug);
  $('.board-title strong').textContent=board.title;$('.board-title>span').textContent=board.meta;document.title=`${board.title} — Sunday Studio`;
  const ids=id==='halloween'?halloweenNav:id===fashionSlug?fashionNav:board.zones.map(z=>z.id);boardNav.replaceChildren(...board.nav.map((label,i)=>{const button=document.createElement('button');button.type='button';button.dataset.go=ids[i];button.textContent=`${String(i).padStart(2,'0')} · ${label}`;return button;}));boardNav.scrollLeft=0;
  $('#library').hidden=true;app.hidden=false;document.body.style.overflow='hidden';$('#canvas-hint').style.opacity='';setTool('hand');goTo(board.focus);viewport.focus({preventScroll:true});
}
function closeBoard(){state.active=false;stopVideos();app.hidden=true;$('#library').hidden=false;document.body.style.overflow='';document.title='Sunday Studio — тематические уроки английского';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(location.hash==='#lessons'){const opener=$(state.board.opener);if(!opener.closest('[hidden]')){opener.focus({preventScroll:true});opener.closest('article').scrollIntoView({block:'center',behavior:'instant'});}}}
function syncRoute(){const id=location.hash.slice(1);if(Object.hasOwn(modules,id))openBoard(id);else if(state.active)closeBoard();}
$('#open-lesson').onclick=()=>{location.hash='halloween';};$('#back-library').onclick=()=>{location.hash='lessons';};
window.addEventListener('hashchange',syncRoute);
appleCompact.addEventListener('change', ({matches}) => {
  for (const zone of appleZones.slice(3)) {
    const card = $(`#zone-${zone.id}`);
    const top = appleSecondRow(matches);
    if (card.style.top === `${zone.y}px`) card.style.top = `${top}px`;
    zone.y = top;
  }
  if (state.active && state.board === modules[appleSlug]) {
    if (state.zone) goTo(state.zone);
    else fitBoard();
  }
});
boardNav.addEventListener('click',e=>{const button=e.target.closest('[data-go]');if(button)goTo(button.dataset.go);});
fashionSwitch.addEventListener('click',()=>goTo(fashionSwitch.dataset.jump));
lessonRoot.addEventListener('click',e=>{const button=e.target.closest('[data-jump]');if(button)goTo(button.dataset.jump);});
$$('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
$('#zoom-in').onclick=()=>zoomAt(state.s*1.2);$('#zoom-out').onclick=()=>zoomAt(state.s/1.2);$('#zoom-label').onclick=()=>zoomAt(1);$('#fit-board').onclick=fitBoard;
mapButton.onclick=e=>{if(!e.detail){fitBoard();return;}const matrix=mapSvg.getScreenCTM(),point=matrix&&new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());if(!point)return;const b=mapSvg.viewBox.baseVal;const x=Math.max(b.x,Math.min(b.x+b.width,point.x)),y=Math.max(b.y,Math.min(b.y+b.height,point.y));state.x=canvasWidth/2-x*state.s;state.y=canvasHeight/2-y*state.s;paint();};
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await app.requestFullscreen();}catch{toast('Полноэкранный режим недоступен в этом браузере.');}};
viewport.addEventListener('wheel',e=>{
  const text=e.target.closest('textarea');if(text&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&text.scrollHeight>text.clientHeight&&((e.deltaY<0&&text.scrollTop>0)||(e.deltaY>0&&text.scrollTop+text.clientHeight<text.scrollHeight-1)))return;
  e.preventDefault();canvasHint.style.opacity='0';const mode=e.deltaMode,unit=mode===1?24:mode===2?Math.max(1,canvasHeight*.8):1,dx=e.deltaX*unit,dy=e.deltaY*unit;
  if(e.ctrlKey||e.metaKey){const r=viewport.getBoundingClientRect();zoomAt(state.s*Math.exp(-dy*.002),e.clientX-r.left,e.clientY-r.top);return;}
  if(e.shiftKey){state.x-=(dx||dy)*1.25;}else{state.x-=dx*1.25;state.y-=dy*1.25;}paint();
}, {passive:false});
function worldPoint(e){const r=viewport.getBoundingClientRect();return{x:(e.clientX-r.left-state.x)/state.s,y:(e.clientY-r.top-state.y)/state.s};}
function isInteractive(target){return target.closest('button,a,label,input,textarea,select,audio,video,summary,details,[contenteditable=true]');}
viewport.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.button!==1)return;
  if(e.pointerType==='touch')state.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(state.pointers.size===2){const p=[...state.pointers.values()],r=viewport.getBoundingClientRect();state.pinch={d:Math.max(1,Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)),s:state.s,x:((p[0].x+p[1].x)/2-r.left-state.x)/state.s,y:((p[0].y+p[1].y)/2-r.top-state.y)/state.s};state.drag=null;viewport.setPointerCapture(e.pointerId);return;}
  const handle=e.target.closest('[data-drag],.user-handle');
  if(isInteractive(e.target)&&!state.space&&e.button!==1)return;
  if(state.tool==='pen'&&!state.space&&e.button!==1){const p=worldPoint(e);const path=document.createElementNS(svgNS,'path');path.setAttribute('d',`M${p.x} ${p.y} l.02 0`);path.setAttribute('fill','none');path.setAttribute('stroke',$('#pen-color').value);path.setAttribute('stroke-width','3');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');state.board.ink.append(path);state.history.push({type:'add',el:path});state.drag={type:'pen',path};}
  else if(handle&&!state.space&&e.button!==1){const el=handle.closest('.frame,.user-element');state.drag={type:'element',el,x:e.clientX,y:e.clientY,left:parseFloat(el.style.left),top:parseFloat(el.style.top)};}
  else if(!e.altKey){state.drag={type:'pan',x:e.clientX,y:e.clientY,left:state.x,top:state.y};viewport.classList.add('dragging');}
  if(state.drag){viewport.setPointerCapture(e.pointerId);e.preventDefault();$('#canvas-hint').style.opacity='0';}
});
viewport.addEventListener('pointermove',e=>{
  if(state.pointers.has(e.pointerId))state.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(state.pinch&&state.pointers.size===2){const p=[...state.pointers.values()],r=viewport.getBoundingClientRect(),d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),pinch=state.pinch;state.s=Math.max(.035,Math.min(2,pinch.s*d/pinch.d));state.x=(p[0].x+p[1].x)/2-r.left-pinch.x*state.s;state.y=(p[0].y+p[1].y)/2-r.top-pinch.y*state.s;paint();return;}
  const d=state.drag;if(!d)return;
  if(d.type==='pan'){state.x=d.left+e.clientX-d.x;state.y=d.top+e.clientY-d.y;paint();}
  else if(d.type==='element'){d.el.style.left=d.left+(e.clientX-d.x)/state.s+'px';d.el.style.top=d.top+(e.clientY-d.y)/state.s+'px';}
  else{const p=worldPoint(e);d.path.setAttribute('d',d.path.getAttribute('d')+` L${p.x} ${p.y}`);}
});
function endPointer(e){state.pointers.delete(e.pointerId);if(state.pointers.size<2)state.pinch=null;const d=state.drag;if(d?.type==='element'&&(parseFloat(d.el.style.left)!==d.left||parseFloat(d.el.style.top)!==d.top)){state.history.push({type:'move',el:d.el,left:d.left,top:d.top});updateMap();}state.drag=null;viewport.classList.remove('dragging');if(viewport.hasPointerCapture(e.pointerId))viewport.releasePointerCapture(e.pointerId);}
viewport.addEventListener('pointerup',endPointer);viewport.addEventListener('pointercancel',endPointer);
function centerPoint(){return{x:(viewport.clientWidth/2-state.x)/state.s,y:(viewport.clientHeight/2-state.y)/state.s};}
function addElement(type,url){const p=centerPoint(),el=document.createElement('div');el.className='user-element '+type;el.dataset.id=++state.serial;el.style.left=p.x-120+'px';el.style.top=p.y-80+'px';const handle=document.createElement('div');handle.className='user-handle';handle.innerHTML='<span>⠿ &nbsp; '+(type==='note'?'MY LITTLE NOTE':type==='text'?'MY WORDS':'A LITTLE INSPIRATION')+'</span>';let del=document.createElement('button');del.className='delete-element';del.textContent='×';del.setAttribute('aria-label','Удалить элемент');del.onclick=()=>{state.history.push({type:'delete',el,parent:el.parentElement});el.remove();updateMap();};handle.append(del);el.append(handle);
  if(type==='photo'){const img=document.createElement('img');img.alt='Добавленное изображение';img.referrerPolicy='no-referrer';img.onload=()=>updateMap();img.onerror=()=>{toast('Фото не загрузилось. Проверь прямую ссылку на изображение.');el.remove();updateMap();};img.src=url;el.append(img);}
  else{let text=document.createElement('div');text.className='editable';text.contentEditable='true';text.setAttribute('role','textbox');text.setAttribute('aria-label',type==='note'?'Текст стикера':'Текст на доске');text.dataset.placeholder=type==='note'?'a little thought…':'Твой текст…';el.append(text);}
  state.board.notes.append(el);state.history.push({type:'add',el});updateMap();setTool('hand');if(type!=='photo')el.querySelector('.editable').focus({preventScroll:true});return el;
}
$('#add-note').onclick=()=>addElement('note');$('#add-text').onclick=()=>addElement('text');
function undo(){const item=state.history.pop();if(!item){toast('Пока нечего отменять.');return;}if(item.type==='add')item.el.remove();else if(item.type==='delete')item.parent.append(item.el);else{item.el.style.left=item.left+'px';item.el.style.top=item.top+'px';}updateMap();}
$('#undo').onclick=undo;
function modal(html){$('#modal-content').innerHTML=html;$('#modal').showModal();}
$('#close-modal').onclick=()=>$('#modal').close();$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const r=$('#modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#modal').close();}});
$('#add-image').onclick=()=>{modal('<div class="handwriting">a picture tells a story</div><h2>Добавить фото</h2><p>Вставь прямую HTTPS-ссылку на изображение со стока. Фото загрузится по ссылке и останется только в текущей сессии.</p><form id="image-form"><label for="image-url">Ссылка на изображение</label><input type="url" id="image-url" placeholder="https://images.unsplash.com/…" required><p id="image-error" role="alert"></p><button class="primary" type="submit">На доску ↗</button></form>');$('#image-form').onsubmit=e=>{e.preventDefault();let u;try{u=new URL($('#image-url').value);}catch{}if(!u||u.protocol!=='https:'){$('#image-error').textContent='Нужна ссылка, начинающаяся с https://';return;}addElement('photo',u.href);$('#modal').close();};};
function resetSession(){const board=state.board;state.history.length=0;board.notes.replaceChildren();board.ink.replaceChildren();
  if(board===modules.halloween){$$('.quiz',board.content).forEach(f=>f.reset());$$('textarea',board.content).forEach(t=>t.value='');$$('.cloze select',board.content).forEach(s=>{s.selectedIndex=0;s.style.borderBottomColor='';});$$('.checklist input',board.content).forEach(i=>i.checked=false);$$('details',board.content).forEach(d=>d.open=false);$('#cloze-feedback').textContent='';$('#word-count').textContent='0 words';$('#word-count').style.color='';clearInterval(timerInterval);timerInterval=null;seconds=60;updateTimer();promptIndex=0;updatePrompt();$('#video-wrap').replaceChildren(halloweenVideo.cloneNode(true));}else if(board===modules[fashionSlug])fashionMedia.reset();
  if(board===modules[tripSlug])tripMedia.reset();if(board===modules[toeflSlug]){toeflMedia.reset();toeflVideo.stopVideo();}if(board===modules[eventSlug]){eventMedia.reset();eventExtra.reset();}if(board===modules[childhoodSlug]){childhoodMedia.reset();childhoodExtra.reset();}if(board===modules[storySlug]){storyMedia.reset();storyExtra.reset();}if(board===modules[appleSlug])appleBoard.reset();board.zones.forEach(z=>{const el=$('#zone-'+z.id);el.style.left=z.x+'px';el.style.top=z.y+'px';});setTool('hand');goTo(board.focus);toast('Доска очищена.');}
$('#reset').onclick=()=>{modal('<div class="handwriting">a fresh little start</div><h2>Начать заново?</h2><p>Текущие заметки, рисунки и ответы исчезнут. Исходный урок вернётся в начальное состояние.</p><div class="dialog-buttons"><button class="primary" id="confirm-reset">Очистить сессию ↻</button><button class="small-btn" id="cancel-reset">Продолжить урок</button></div>');$('#confirm-reset').onclick=()=>{$('#modal').close();resetSession();};$('#cancel-reset').onclick=()=>$('#modal').close();};
function showHelp(){modal('<div class="handwriting">make yourself at home</div><h2>Твоя свободная доска</h2><p>Исследуй урок в любом направлении. Меню сверху и мини-карта помогают быстро перейти в нужную зону.</p><div class="help-grid"><span>Двигаться</span><span>Колесо — вверх и вниз, <kbd>Shift</kbd> + колесо — влево и вправо. На тачпаде — двумя пальцами. За фон или свободную часть карточки можно тянуть рукой.</span><span>Масштаб</span><span><kbd>Ctrl</kbd> + колесо, щипок двумя пальцами или кнопки <kbd>−</kbd> <kbd>+</kbd>.</span><span>Карточки</span><span>Перетаскивай за верхнюю полоску с номером. Чтобы выделить текст мышью, удерживай <kbd>Alt</kbd>.</span><span>Добавить</span><span><kbd>N</kbd> — стикер · <kbd>T</kbd> — текст · кнопка фото — картинка по ссылке.</span><span>Рисовать</span><span><kbd>P</kbd> — карандаш · <kbd>H</kbd> — рука. Цвет — под карандашом.</span><span>Отменить</span><span><kbd>Ctrl Z</kbd> — последнее добавление или перемещение.</span><span>Клавиатура</span><span>Стрелки — движение · <kbd>0</kbd> — вся доска · <kbd>Esc</kbd> — рука.</span></div><p><b>Всё временно:</b> заметки, ответы, рисунки и перемещения хранятся только до обновления страницы. Можно вернуться в каталог и продолжить урок в этой же вкладке.</p>');}
$('#board-help').onclick=showHelp;
$('#about-button').onclick=()=>modal('<div class="handwriting">a little English, a little magic</div><h2>Sunday Studio</h2><p>Маленькая студия тематических уроков английского. Здесь язык живёт в историях, разговорах и красивых деталях.</p><p>Выбирай уровень и тему, открывай доску и занимайся в своём ритме — самостоятельно, с другом или преподавателем. Первый урок: Halloween & autumn things, A2+ / Pre-Intermediate.</p><p>Доска — место для экспериментов: добавляй заметки, фото и рисунки. После обновления урок снова будет чистым.</p>');
$('#sources-button').onclick=()=>modal('<div class="handwriting">a few lovely sources</div><h2>Фото и материалы</h2><p>Фотографии подключены по внешним ссылкам и не хранятся в папке проекта. Текст истории и задания созданы для этого урока.</p><div class="source-list"><a href="https://unsplash.com/photos/MYRG0ptGh50" target="_blank" rel="noopener noreferrer">David Menidrey / Unsplash — Halloween pumpkins ↗</a><a href="https://unsplash.com/photos/ed5KySP1tfQ" target="_blank" rel="noopener noreferrer">Beth Teutschmann / Unsplash — autumn pumpkins ↗</a><a href="https://www.pexels.com/photo/book-coffee-and-a-autumn-leaves-14257869/" target="_blank" rel="noopener noreferrer">Ioana Motoc / Pexels — coffee & autumn leaves ↗</a><a href="https://www.youtube.com/watch?v=TSsPTSMWoJE" target="_blank" rel="noopener noreferrer">This is Britain — Halloween / YouTube ↗</a></div>');
function filterLessons(level){$$('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.level===level);b.setAttribute('aria-pressed',String(b.dataset.level===level));});let count=0;$$('.lesson-card').forEach(card=>{const match=level==='all'||(card.dataset.level||'a2')===level;card.hidden=!match;if(match)count++;});$('#empty-state').hidden=count>0;$('#result-count').textContent=count+' '+(count===1?'доска':count>=2&&count<=4?'доски':'досок');}
$('.count').textContent=String($$('.lesson-card').length).padStart(2,'0');$('.filter[data-level=all] span').textContent=String($$('.lesson-card').length);filterLessons('all');
$$('.filter').forEach(b=>b.onclick=()=>filterLessons(b.dataset.level));$('#show-all').onclick=()=>filterLessons('all');
$$('[data-quiz]').forEach(form=>{
  form.addEventListener('submit',e=>{e.preventDefault();let score=0,answered=0;const type=form.dataset.quiz;$$('.question',form).forEach((field,i)=>{const value=$('input:checked',field)?.value;const correct=value!==undefined&&Number(value)===quizData[type][i].a;field.classList.toggle('correct',correct);field.classList.toggle('incorrect',value!==undefined&&!correct);const fb=$('.feedback',field);fb.hidden=false;if(value===undefined)fb.textContent='Choose an answer first.';else{answered++;score+=correct?1:0;fb.textContent=(correct?'✓ Yes! ':'↳ Not quite. ')+quizData[type][i].e;}});$('.quiz-score',form).textContent=`${score} / ${quizData[type].length}${answered<quizData[type].length?' · answer every question':''}`;});
  form.addEventListener('reset',()=>{$$('.question',form).forEach(f=>{f.classList.remove('correct','incorrect');$('.feedback',f).hidden=true;$('.feedback',f).textContent='';});$('.quiz-score',form).textContent='';});
});
$('#check-cloze').onclick=()=>{let score=0;$$('.cloze select').forEach(s=>{const correct=s.value===s.dataset.answer;score+=correct?1:0;s.style.borderBottomColor=correct?'#6b8150':'#a85845';});$('#cloze-feedback').textContent=score===3?'✓ 3 / 3 — A lovely autumn postcard!':`${score} / 3. Look at the word jar and try again.`;};
$('#video-wrap').addEventListener('click',e=>{if(!e.target.closest('#load-video'))return;const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/TSsPTSMWoJE?rel=0&autoplay=1';frame.title='This is Britain — Halloween';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';$('#video-wrap').replaceChildren(frame);});
$('#next-prompt').onclick=()=>{promptIndex=(promptIndex+1)%prompts.length;updatePrompt();};
function updateTimer(){$('#timer').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');$('#timer-button').textContent=timerInterval?'Pause':seconds===0?'Again 60s':seconds===60?'Start 60s':'Continue';}
$('#timer-button').onclick=()=>{if(timerInterval){clearInterval(timerInterval);timerInterval=null;updateTimer();return;}if(seconds===0)seconds=60;const end=Date.now()+seconds*1000;timerInterval=setInterval(()=>{seconds=Math.max(0,Math.ceil((end-Date.now())/1000));if(seconds===0){clearInterval(timerInterval);timerInterval=null;toast('One lovely minute! Ask your partner a question.');}updateTimer();},250);updateTimer();};
$('#writing').addEventListener('input',()=>{const text=$('#writing').value.trim(),n=text?text.split(/\s+/).length:0;$('#word-count').textContent=n+' '+(n===1?'word':'words')+(n>=60&&n<=80?' · lovely!':'');$('#word-count').style.color=n>=60&&n<=80?'#61734c':n>80?'#9b5542':'';});
let keyboardFocus=false;
document.addEventListener('pointerdown',()=>{keyboardFocus=false;},true);
viewport.addEventListener('focusin',e=>{if(!keyboardFocus||!state.active||e.target===viewport)return;const control=e.target.getBoundingClientRect(),area=viewport.getBoundingClientRect();if(control.top<area.top+18)state.y+=area.top+38-control.top;else if(control.bottom>area.bottom-72)state.y-=control.bottom-area.bottom+85;if(control.left<area.left+52)state.x+=area.left+60-control.left;else if(control.right>area.right-12)state.x-=control.right-area.right+20;paint();});
document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboardFocus=true;if(!state.active||$('#modal').open||e.target.closest('input,textarea,select,[contenteditable=true]'))return;let k=e.key.toLowerCase();if(e.code==='Space'&&!e.target.closest('button,a,summary')){e.preventDefault();state.space=true;viewport.style.cursor='grab';}if(k==='h')setTool('hand');if(k==='p')setTool('pen');if(k==='n'){e.preventDefault();addElement('note');}if(k==='t'){e.preventDefault();addElement('text');}if(k==='escape')setTool('hand');if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();undo();}if(k==='0'){e.preventDefault();fitBoard();}if(k==='+'||k==='='){e.preventDefault();zoomAt(state.s*1.2);}if(k==='-'){e.preventDefault();zoomAt(state.s/1.2);}if(k.startsWith('arrow')){e.preventDefault();const d=80;if(k==='arrowleft')state.x+=d;if(k==='arrowright')state.x-=d;if(k==='arrowup')state.y+=d;if(k==='arrowdown')state.y-=d;paint();}});
document.addEventListener('keyup',e=>{if(e.code==='Space'){state.space=false;viewport.style.cursor='';}});window.addEventListener('blur',()=>{state.space=false;state.drag=null;state.pointers.clear();state.pinch=null;viewport.style.cursor='';});
new ResizeObserver(()=>{if(state.active){measureCanvas();updateMap();paint();}}).observe(viewport);
lessonRoot.addEventListener('toggle',()=>{if(state.active)updateMap();},true);
// No persistent storage: the published lesson is immutable; all changes live in this tab.
syncRoute();
$$('img').forEach(img=>img.addEventListener('error',()=>{img.style.opacity='.18';img.style.background='#bba482';img.title='Фото временно недоступно';}));
