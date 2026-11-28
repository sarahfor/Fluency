const dialog=document.querySelector('#game-intro-dialog');
const KEY='fluent.github.fluency.game-intros';
const guides={
 logo:{title:'Know the logo',steps:['Pick a company.','Find its app icon.'],notice:'See who provides the AI apps you recognize.'},
 model:{title:'Know the model',steps:['Pick a model name.','Match it to its developer.'],notice:'One developer may be the answer more than once.'},
 nextthree:{title:'Next Three',steps:['Choose the next word.','Compare it with a tiny predictor.'],notice:'Your choice becomes part of the next clue. The examples are written for this game.'},
 wordmap:{title:'What did the model predict?',steps:['Guess the published word pairing.','Reveal what the historical model associated.'],notice:'Some pairings show stereotypes. Guessing one does not mean agreeing with it.'},
 voice:{title:'Speak, then what?',steps:['Choose a voice tool for each task.','Fix a simulated text error.'],notice:'This game uses no microphone and sends no message.'}
};
let seen=new Set(),startGame=()=>{},returnFocus=null;
try{const saved=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(saved))seen=new Set(saved.filter(id=>id in guides));}catch{}

function closeIntro(){dialog.close();startGame=()=>{};const target=returnFocus?.isConnected?returnFocus:null;target?.focus({preventScroll:true});returnFocus=null;}

export function openGameIntro(id,start,{force=false}={}){
 if(!(id in guides)||dialog.open)return;
 if(seen.has(id)&&!force){start();return;}
 const guide=guides[id];startGame=start;returnFocus=document.activeElement;
 dialog.innerHTML=`<div class="game-intro-top"><span>Quick guide</span><button type="button" data-intro-close aria-label="Close guide">×</button></div><div class="game-intro-body"><h1 id="game-intro-title" tabindex="-1">${guide.title}</h1><p>Two moves to get started:</p><div class="game-intro-steps" role="list">${guide.steps.map((step,i)=>`<div role="listitem"><span aria-hidden="true">${i+1}</span><span>${step}</span></div>`).join('')}</div><div class="game-intro-notice"><strong>What to notice</strong><p>${guide.notice}</p></div></div><div class="game-intro-footer"><button type="button" class="game-intro-later" data-intro-close>Not now</button><button type="button" class="game-intro-start" data-intro-start>Start game</button></div>`;
 dialog.querySelectorAll('[data-intro-close]').forEach(button=>button.addEventListener('click',closeIntro));
 dialog.querySelector('[data-intro-start]').addEventListener('click',()=>{const launch=startGame;seen.add(id);try{localStorage.setItem(KEY,JSON.stringify([...seen]));}catch{}closeIntro();launch();});
 dialog.showModal();dialog.querySelector('#game-intro-title').focus({preventScroll:true});
}

dialog.addEventListener('cancel',event=>{event.preventDefault();closeIntro();});
