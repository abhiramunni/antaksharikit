const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/antaksharikit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='AntakshariKit','intro title');
  click($('#intro'));ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='antaksharikit-hero.webp','hero image');
  ok($('.flatlayImg').getAttribute('src')==='antaksharikit-flatlay.webp','flatlay image');
  ok(txt('#statLetters')==='26','26 letters stat');
  ok(txt('#statSongs')==='76','76 starter songs (25x3+X free)');
  ok(txt('#statThemes')==='6','6 themes stat');
  ok($$('#letterGrid button').length===26,'26 letter buttons');
  ok($$('#themeGrid .themeCard').length===7,'7 theme cards incl open');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok($$('#coachDots i').length===3,'3 coach dots');
  ok(!$('#coach').hidden,'coach visible first visit');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('Tip 2 of 3')===0,'coach tip2');
  click($('#coachNext'));click($('#coachNext'));ok($('#coach').hidden,'coach ends');
  // initial state
  ok(txt('#bigLetter')==='M','opens on M');
  ok(txt('#turnText')==='Team Sur, you are up','Team Sur opens');
  ok($$('#pods .pod').length===2,'2 pods');
  ok(txt('#timerText')==='0:45','45s default clock');
  ok($('#logEmpty').style.display!=='none','empty log note');
  // empty song guard
  click($('#sangBtn'));ok(txt('#stageMsg').indexOf('Type the song')===0,'empty song guard');
  // wrong letter guard + accept-anyway
  $('#songInput').value='Kabira';click($('#sangBtn'));
  ok(txt('#stageMsg').indexOf('starts with K')>-1,'wrong-letter warning');
  ok(txt('#bigLetter')==='M','letter unchanged after warning');
  click($('#sangBtn')); // host accepts
  ok(txt('#bigLetter')==='A','Kabira ends A -> next letter A');
  ok(txt('#turnText')==='Team Taal, you are up','turn passes to Taal');
  ok($$('#pods .podScore')[0].textContent==='10','Sur scored 10');
  ok($$('#logList li').length===1,'log 1 entry');
  // correct-letter song chains: Aane Wala Pal ends L
  $('#songInput').value='Aane Wala Pal';click($('#sangBtn'));
  ok(txt('#bigLetter')==='L','Aane Wala Pal -> L');
  ok($$('#pods .podScore')[1].textContent==='10','Taal scored 10');
  ok(txt('#turnText')==='Team Sur, you are up','turn back to Sur');
  // hint halves points: L hint then Lag Jaa Gale ends E
  click($('#hintBtn'));ok(!$('#hintBox').hidden,'hint shows');
  ok(txt('#hintBox').indexOf('Lag Jaa Gale')>-1,'hint suggests Lag Jaa Gale');
  ok(txt('#sangBtn').indexOf('+5')>-1,'sang button shows +5');
  $('#songInput').value='Lag Jaa Gale';click($('#sangBtn'));
  ok($$('#pods .podScore')[0].textContent==='15','hint song scores 5 (10+5)');
  ok(txt('#bigLetter')==='E','Lag Jaa Gale -> E');
  ok($('#hintBox').hidden,'hint box cleared next turn');
  // pass keeps letter
  click($('#passBtn'));
  ok(txt('#bigLetter')==='E','pass keeps letter E');
  ok(txt('#turnText')==='Team Sur, you are up','pass moves turn');
  // all-pass spins fresh letter (2 teams: Sur pass = streak2 -> spin)
  click($('#passBtn'));
  ok($$('#logList li').length>=5,'all-pass logged');
  ok(txt('#stageMsg').indexOf('Nobody could sing')===0,'all-pass message');
  // undo restores pre-pass state
  const logBefore=$$('#logList li').length;
  click($('#undoBtn'));
  ok($$('#logList li').length<logBefore,'undo shrinks log');
  // bank explorer
  click($$('#letterGrid button').find(b=>b.dataset.l==='K'));
  ok(txt('#bankTitle')==='Songs starting with K','bank K title');
  ok($$('#bankList li').length===3&&txt('#bankList').indexOf('Kabira')>-1,'bank K songs');
  click($$('#letterGrid button').find(b=>b.dataset.l==='X'));
  ok(txt('#bankList').indexOf('free letter')>-1,'X free letter note');
  // theme toggle
  click($$('#themeGrid .themeCard')[2]);
  ok(txt('#themeChip').indexOf('Rain')>-1,'rain theme chip');
  click($$('#themeGrid .themeCard')[2]);
  ok(txt('#themeChip').indexOf('Open round')===0,'theme toggles back to open');
  // team count 3 then back to 2 keeps scores
  click($$('#teamCountSeg button')[1]);
  ok($$('#pods .pod').length===3,'3 pods after switch');
  ok($$('#teamInputs input').length===3,'3 name inputs');
  click($$('#teamCountSeg button')[0]);
  ok($$('#pods .pod').length===2,'back to 2 pods');
  // rename team
  const inp=$$('#teamInputs input')[0];inp.value='Team Kochi';inp.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(txt('#pods').indexOf('Team Kochi')>-1,'rename reflects in pods');
  // timer + target segs
  click($$('#timerSeg button')[0]);ok(txt('#timerText')==='0:30','30s clock set');
  click($$('#targetSeg button')[0]);ok(txt('#pods').indexOf('target 50')>-1,'target 50 in pods');
  // guides accordion single-open
  const gb=$$('#guideList .guide button');click(gb[0]);
  ok(!gb[0].nextElementSibling.hidden,'guide 1 opens');
  click(gb[1]);ok(gb[0].nextElementSibling.hidden&&!gb[1].nextElementSibling.hidden,'guide accordion single-open');
  // fresh match resets
  click($('#newMatchBtn'));
  ok($$('#pods .podScore').every(e=>e.textContent==='0'),'fresh match zeroes scores');
  ok($$('#logList li').length===0,'fresh match clears log');
  ok(txt('#pods').indexOf('Team Kochi')>-1,'fresh match keeps names');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('antaksharikit-v1'));
  ok(saved&&saved.teams.length===2&&saved.timerSecs===30&&saved.target===50,'localStorage persisted');
  // win flow: target 50, alternate correct songs via direct letter reads
  let guard=0;
  while($('#winnerBanner').hidden&&guard<30){
    guard++;
    const L=txt('#bigLetter');
    // craft a song starting and ending with L so chain is stable
    $('#songInput').value=L+'a '+L.toLowerCase()+'a';
    click($('#sangBtn'));
  }
  ok(!$('#winnerBanner').hidden,'winner banner at target');
  ok(txt('#winnerText').indexOf('wins the night')>-1,'winner text');
  ok(txt('#statMatches')==='1','matches won counter 1');
  ok(txt('#turnText').indexOf('Match over')===0,'match over banner');
  click($('#passBtn'));ok(txt('#stageMsg').indexOf('match is over')>-1,'pass blocked after over');
  click($('#rematchBtn'));
  ok($('#winnerBanner').hidden,'rematch hides banner');
  ok($$('#pods .podScore').every(e=>e.textContent==='0'),'rematch zeroes scores');
  // copy summary (clipboard absent in jsdom -> text fallback)
  click($('#copyBtn'));
  ok(txt('#copyMsg').indexOf('AntakshariKit score summary')>-1||txt('#copyMsg').indexOf('Copied')>-1,'copy summary produced');
  // erase two-tap
  click($('#eraseBtn'));ok(txt('#eraseBtn').indexOf('Tap again')===0,'erase arms');
  click($('#eraseBtn'));
  ok(txt('#bigLetter')==='M','erase resets to M');
  ok(txt('#turnText')==='Team Sur, you are up','erase resets teams');
  ok(txt('#statMatches')==='0','erase resets win count');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.message)}
 console.log('QA '+pass+'/'+(pass+fail)+(fails.length?' FAILS: '+fails.join(' ;; '):' ALL PASS'));
 process.exit(fail?1:0);
},600);
