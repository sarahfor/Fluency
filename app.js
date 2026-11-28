import {loadActivities,activityTeaser,bindActivities,openActivity,isActivityComplete} from './activities.js?v=20261115-map';
import {startWordMapGame} from './embedding-game.js?v=20261115-ten-rounds';
import {startVoiceGame} from './voice-game.js?v=20261115-map';
import {startNextThreeGame} from './next-three-game.js?v=20261128';
import {openGameIntro} from './game-intro.js?v=20261128';

const app=document.querySelector('#app');
const MAP_KEY='fluent.github.fluency.map';
let view='games',mapCompleted=new Set(),storageOK=true,wordbank=[],query='';
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function saveMap(){try{localStorage.setItem(MAP_KEY,JSON.stringify([...mapCompleted]));}catch{storageOK=false;}}
function markMapDone(id){mapCompleted.add(id);saveMap();}
function mapRow({number,title,description,action,label,done=false}){
 return `<li class="map-item ${done?'is-done':''}"><div class="map-rail" aria-hidden="true"><span>${done?'✓':number}</span></div><div class="map-card"><div class="map-card-copy"><span class="map-status">${done?'Played':'Ready to play'}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></div><button class="map-button" ${action}>${done?'Play again':label}</button></div></li>`;
}
function gamesPage(){
 const games=[
  {number:'01',title:'Know the model',description:'Match model names such as Astra, Fable, and Opus to their developers.',action:'data-activity="model-challenge"',label:'Play the model game',done:isActivityComplete('model-challenge')},
  {number:'02',title:'Next Three',description:'Guess the next word, build three-word chains, then change the context across 10 levels.',action:'data-next-three',label:'Play Next Three',done:mapCompleted.has('nextthree')},
  {number:'03',title:'What did the model predict?',description:'Match 10 published word-model pairings, from familiar connections to harder stereotypes.',action:'data-word-map',label:'Play the prediction game',done:mapCompleted.has('prediction10')},
  {number:'04',title:'Speak, then what?',description:'Choose a voice tool, then catch a mistake before a simulated send.',action:'data-voice-game',label:'Play the voice game',done:mapCompleted.has('voice')}
 ];
 return `<div class="fluent-home"><div class="intro"><div class="eyebrow">Learn AI through play</div><h1>Learn AI. One game at a time.</h1><p>Start with the logos, then pick your next challenge.</p></div>${activityTeaser('logo')}<section class="game-map" aria-labelledby="game-map-title"><div class="map-heading"><div class="eyebrow">More games</div><h2 id="game-map-title">Keep playing.</h2><p>Choose any game. Replay whenever you want.</p></div><ol class="map-list">${games.map(mapRow).join('')}</ol></section></div>`;
}
function filteredWords(){const needle=query.toLocaleLowerCase().trim();return wordbank.filter(term=>`${term.name} ${term.definition} ${term.example}`.toLocaleLowerCase().includes(needle));}
function wordEntries(){return filteredWords().map(term=>`<article class="word-entry"><div class="eyebrow">AI term</div><h2>${esc(term.name)}</h2><p>${esc(term.definition)}</p><p class="example">${esc(term.example)}</p><a href="${esc(term.source.url)}" target="_blank" rel="noopener noreferrer">Source: ${esc(term.source.title)} ↗</a></article>`).join('')||'<p class="empty-state">No matching terms. Try “prompt” or “model.”</p>';}
function wordBankPage(){return `<div class="page-head"><div class="eyebrow">Keep the words close</div><h1>Word Bank.</h1><p>Search plain-language AI terms. Each card has an everyday example and a source to explore.</p></div><div class="wordbank-guide"><strong>Try it</strong><span>Type a word or idea, then open a card’s source when you want more detail.</span></div><label for="word-search" class="search-label">Find a term</label><input id="word-search" class="search-field" type="search" placeholder="Search terms or meanings" value="${esc(query)}" autocomplete="off"><p id="word-count" class="muted" aria-live="polite">${filteredWords().length} ${filteredWords().length===1?'term':'terms'}</p><div class="word-grid">${wordEntries()}</div><p class="wordbank-review">Definitions and examples reviewed September 29, 2026. The Word Bank is a reference, not a game score.</p>`;}
function sourceCard(title,body,links){return `<article class="source-card"><h2>${esc(title)}</h2><p>${body}</p><ul class="game-source-links">${links.map(([label,url])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></li>`).join('')}</ul></article>`;}
function sourcesPage(){return `<div class="page-head"><div class="eyebrow">Behind the games</div><h1>Sources and context.</h1><p>Use these links after a round to check the idea behind it. Sources support the concepts; they do not test whether Fluent improves learning. Word Bank cards link to their own sources.</p></div>${sourceCard('Know the logo · Know the model','Each matching game links to official sources beside its connections. A company, an app, and a model can be different things.',[['OpenAI · ChatGPT','https://help.openai.com/en/articles/9125172-the-chatgpt-home-page'],['Google DeepMind · Gemini','https://deepmind.google/models/gemini/'],['Anthropic · Claude','https://www.anthropic.com/claude']])}${sourceCard('Next Three','This game counts next words in authored example sentences. It is a toy predictor, not a modern language model. Modern text models use tokens, which are not always whole words.',[['Google · Introduction to language models','https://developers.google.com/machine-learning/crash-course/llm/index'],['Google · N-grams','https://developers.google.com/machine-learning/glossary#n-gram'],['OpenAI · Tokens and text generation','https://developers.openai.com/api/docs/concepts']])}${sourceCard('What did the model predict?','The pairings come from a historical static word-embedding study. Fluent wrote the answer choices and level order; it does not run that model.',[['Bolukbasi et al. (2016) · NeurIPS paper','https://arxiv.org/abs/1607.06520']])}${sourceCard('Speak, then what?','The situations and recording are simulated. These product guides explain dictation, transcription, and voice conversation.',[['Wispr Flow · Dictation','https://docs.wisprflow.ai/articles/2772472373-what-is-flow'],['OpenAI · Transcription','https://developers.openai.com/api/docs/guides/transcription'],['Google · Gemini Live','https://support.google.com/gemini/answer/15274899']])}<article class="source-card"><h2>Research and design notes</h2><p>Fluent is an independent prototype. A completion mark records that a game was played; it does not measure AI fluency or learning effectiveness. Reviewed November 28, 2026.</p><p><a href="https://github.com/sarahfor/Fluency/blob/main/GAME_DESIGN.md" target="_blank" rel="noopener noreferrer">Game design notes ↗</a> · <a href="https://github.com/sarahfor/Fluency/blob/main/RESEARCH_REFERENCES.md" target="_blank" rel="noopener noreferrer">Full research references ↗</a></p></article>`;}
function render(){
 app.innerHTML=`<div class="app-shell"><header class="site-header"><div class="brand"><span class="brand-mark">f</span>fluent</div><nav class="nav" aria-label="Main navigation"><button data-view="games" class="${view==='games'?'active':''}" ${view==='games'?'aria-current="page"':''}>Games</button><button data-view="words" class="${view==='words'?'active':''}" ${view==='words'?'aria-current="page"':''}>Word Bank</button><button data-view="sources" class="${view==='sources'?'active':''}" ${view==='sources'?'aria-current="page"':''}>Sources</button></nav></header><main id="main" class="workspace" tabindex="-1">${!storageOK?'<p class="storage-note" role="status">Browser storage is unavailable. Completion marks will last until this page closes.</p>':''}${view==='games'?gamesPage():view==='words'?wordBankPage():sourcesPage()}</main></div>`;
 app.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{view=button.dataset.view;render();app.querySelector('#main')?.focus({preventScroll:true});}));
 bindActivities(app,{award:()=>0,onClose:render});
 app.querySelectorAll('[data-activity]').forEach(button=>button.onclick=()=>openGameIntro('model',()=>openActivity(button.dataset.activity)));
 app.querySelector('[data-explore]')?.addEventListener('click',()=>openGameIntro('logo',()=>openActivity('company-match')));
 app.querySelectorAll('[data-next-three]').forEach(button=>button.addEventListener('click',()=>openGameIntro('nextthree',()=>startNextThreeGame({onComplete:()=>markMapDone('nextthree'),onClose:render}))));
 app.querySelectorAll('[data-word-map]').forEach(button=>button.addEventListener('click',()=>openGameIntro('wordmap',()=>startWordMapGame({onComplete:()=>{markMapDone('prediction10');return 0;},onClose:render}))));
 app.querySelectorAll('[data-voice-game]').forEach(button=>button.addEventListener('click',()=>openGameIntro('voice',()=>startVoiceGame({onComplete:()=>{markMapDone('voice');return 0;},onClose:render}))));
 const search=app.querySelector('#word-search');if(search)search.addEventListener('input',()=>{query=search.value;app.querySelector('.word-grid').innerHTML=wordEntries();app.querySelector('#word-count').textContent=`${filteredWords().length} ${filteredWords().length===1?'term':'terms'}`;});
}
async function init(){
 try{
  const [wordResponse]=await Promise.all([fetch('./wordbank.json?v=20261128-wordbank'),loadActivities()]);
  if(!wordResponse.ok)throw new Error('Word Bank unavailable');
  wordbank=(await wordResponse.json()).terms;
  try{const saved=JSON.parse(localStorage.getItem(MAP_KEY)||'[]');mapCompleted=new Set(Array.isArray(saved)?saved.filter(id=>['voice','prediction10','nextthree'].includes(id)):[]);}catch{mapCompleted=new Set();}
  render();
 }catch{app.innerHTML='<main class="workspace"><h1>The games didn’t load.</h1><p>Please reload the page to try again.</p><button class="primary" id="reload">Reload games</button></main>';document.querySelector('#reload').addEventListener('click',()=>location.reload());}
}
init();
