// Authored teaching examples. Counts are illustrative, not measurements of any real model.
export const nextThreeLevels=[
 {title:'One familiar word',tier:'Warm-up',steps:1,context:2,prompts:['At breakfast I spread jam on my'],lines:[['toast',4],['bagel',2],['plate',1]],note:'The most common continuation in these examples wins.'},
 {title:'A second guess',tier:'Warm-up',steps:1,context:2,prompts:['The puppy chased the'],lines:[['ball',4],['squirrel',2],['shadow',1]],note:'A likely word is not the only word that makes sense.'},
 {title:'Keep the chain going',tier:'Build a chain',steps:2,context:3,prompts:['The astronaut opened the'],lines:[['silver door',4],['blue hatch',3],['paper map',2]],note:'Your first choice becomes part of the context for the second.'},
 {title:'Take another route',tier:'Build a chain',steps:2,context:3,prompts:['I ordered a'],lines:[['hot tea',4],['cold coffee',3],['spicy soup',2]],note:'Different first words can lead to different next words.'},
 {title:'Three words ahead',tier:'Next three',steps:3,context:4,prompts:['The magician pulled out a'],lines:[['bright red scarf',4],['tiny white rabbit',3],['folded paper map',2]],note:'One word at a time builds a three-word continuation.'},
 {title:'A new branch',tier:'Next three',steps:3,context:4,prompts:['For the picnic we packed'],lines:[['fresh fruit salad',4],['warm cheese rolls',3],['fizzy apple juice',2]],note:'A plausible sentence can differ from the predictor’s top path.'},
 {title:'One word changes the place',tier:'Context twist',steps:3,context:6,prompts:['At the river bank we saw the','At the savings bank we saw the'],lines:[['small fishing boat',4,0],['tall green reeds',2,0],['old stone bridge',1,0],['friendly bank teller',4,1],['long waiting line',2,1],['heavy steel vault',1,1]],note:'The same word, bank, points to different places when its surrounding words change.'},
 {title:'One word changes the animal',tier:'Context twist',steps:3,context:7,prompts:['The baseball bat was seen near the','The flying bat was seen near the'],lines:[['crowded baseball field',4,0],['empty team dugout',2,0],['bright stadium lights',1,0],['dark mountain cave',4,1],['tall forest trees',2,1],['quiet barn roof',1,1]],note:'The clue before bat changes which continuation appears most often.'},
 {title:'Read the whole clue',tier:'Context twist',steps:3,context:7,prompts:['The forecast said the sky would','The story said the sky would'],lines:[['bring heavy rain',4,0],['turn dark soon',2,0],['clear by morning',1,0],['glow bright purple',4,1],['open like curtains',2,1],['sing until sunrise',1,1]],note:'A short matching phrase may miss the clue; longer context can change the prediction.'},
 {title:'Steer the scene',tier:'Final round',steps:3,context:8,prompts:['On the space station the crew opened the','At the mountain camp the crew opened the'],lines:[['outer airlock hatch',4,0],['sealed supply crate',2,0],['small metal cabinet',1,0],['warm canvas tent',4,1],['heavy wooden gate',2,1],['old medical kit',1,1]],note:'Changing the setup changes the prediction. You can still choose a different direction.'}
];

export const wordParts=text=>String(text).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];

export function nextWordPrediction(level,promptIndex,chosen=[]){
 const phrase=wordParts(level.prompts[promptIndex]).concat(chosen.map(word=>word.toLowerCase()));
 const branches=level.lines.map(([ending,weight,which=0])=>({words:wordParts(level.prompts[which]).concat(wordParts(ending)),weight}));
 const step=chosen.length;
 const candidates=new Set(level.lines.map(([ending])=>wordParts(ending)[step]).filter(Boolean));
 for(let width=Math.min(level.context,phrase.length);width>=1;width--){
  const counts=new Map();
  for(const branch of branches){
   for(let i=width;i<branch.words.length;i++){
    if(branch.words.slice(i-width,i).join(' ')!==phrase.slice(-width).join(' '))continue;
    const next=branch.words[i];counts.set(next,(counts.get(next)||0)+branch.weight);
   }
  }
  const ranked=[...counts].filter(([word])=>candidates.has(word)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  if(ranked.length)return {word:ranked[0][0],count:ranked[0][1],total:ranked.reduce((sum,[,n])=>sum+n,0),used:width};
 }
 const counts=new Map();
 for(const [ending,weight] of level.lines){const word=wordParts(ending)[step];counts.set(word,(counts.get(word)||0)+weight);}
 const ranked=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 return {word:ranked[0][0],count:ranked[0][1],total:ranked.reduce((sum,[,n])=>sum+n,0),used:0};
}

export function wordOptions(level,step,selectedPrompt){
 const choices=new Set();
 for(const [ending,,which=0] of level.lines){
  if(which===selectedPrompt)choices.add(wordParts(ending)[step]);
 }
 for(const [ending] of level.lines)choices.add(wordParts(ending)[step]);
 const words=[...choices].filter(Boolean).slice(0,6);
 const shift=(step+level.context+selectedPrompt)%words.length;
 return words.slice(shift).concat(words.slice(0,shift));
}
