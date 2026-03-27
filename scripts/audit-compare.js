// Audit comparison: Old Cargo canonical data vs live Sanity data
const oldProjects = {
  '19-crimes-website': {title:'19 Crimes Website',desc:224,credits:1,body:224,proofMedia:2,vimeo:false,press:1},
  'alwaysproud': {title:'#AlwaysProud',desc:399,credits:5,body:399,proofMedia:2,vimeo:true,press:2},
  'apple-vision-pro-immersive-environment-wwdc24': {title:'Apple Vision Pro',desc:332,credits:0,body:332,proofMedia:2,vimeo:false,press:2},
  'blue-diamond-homepage-animation': {title:'Blue Diamond Homepage Animation',desc:0,credits:4,body:0,proofMedia:2,vimeo:true,press:1},
  'blue-diamond-olympic-sponsorship': {title:'Blue Diamond Olympic Sponsorship',desc:106,credits:2,body:106,proofMedia:8,vimeo:false,press:0},
  'bmc-it-for-the-win': {title:'BMC: IT FOR THE WIN',desc:189,credits:4,body:189,proofMedia:3,vimeo:false,press:1},
  'bmc-super-fy-me': {title:'BMC SUPER-FY ME',desc:290,credits:5,body:290,proofMedia:2,vimeo:false,press:0},
  'bmc-the-cloud': {title:'BMC: THE CLOUD',desc:160,credits:4,body:160,proofMedia:4,vimeo:false,press:1},
  'chevron-canada-town-pantry': {title:'Chevron Canada: Town Pantry',desc:70,credits:2,body:70,proofMedia:5,vimeo:false,press:0},
  'chevron-home-team-sports': {title:'Chevron: Home Team Sports',desc:0,credits:2,body:0,proofMedia:4,vimeo:true,press:0},
  'chevron-tv': {title:'Chevron TV',desc:0,credits:3,body:0,proofMedia:13,vimeo:false,press:0},
  'citrix-html5-mobile': {title:'Citrix HTML5 Mobile',desc:51,credits:2,body:51,proofMedia:3,vimeo:false,press:0},
  'citrix-synergy': {title:'Citrix Synergy',desc:84,credits:3,body:84,proofMedia:3,vimeo:true,press:0},
  'citrix-workspace': {title:'Citrix Workspace',desc:0,credits:0,body:0,proofMedia:2,vimeo:true,press:0},
  'communities-launch-video': {title:'Communities Launch Video',desc:125,credits:0,body:125,proofMedia:2,vimeo:true,press:0},
  'condo-tv-commercial': {title:'Condo TV Commercial',desc:285,credits:3,body:285,proofMedia:2,vimeo:true,press:0},
  'cool-effect-launch-video': {title:'Cool Effect Launch Video',desc:46,credits:2,body:46,proofMedia:2,vimeo:true,press:0},
  'crystal-cruises-25th-anniversary': {title:'Crystal Cruises 25th',desc:118,credits:2,body:118,proofMedia:2,vimeo:true,press:0},
  'hack-week-2022': {title:'Hack Week 2022',desc:153,credits:2,body:153,proofMedia:2,vimeo:true,press:0},
  'mama-i-made-it-ongoing-social-series': {title:'Mama I Made It',desc:177,credits:2,body:177,proofMedia:2,vimeo:true,press:0},
  'me-on-twitter': {title:'Me On Twitter',desc:124,credits:6,body:124,proofMedia:3,vimeo:false,press:2},
  'music-of-breezeville-bandcamp': {title:'Music of Breezeville',desc:0,credits:3,body:0,proofMedia:2,vimeo:false,press:1},
  'nba-playoffs-tv-commercials': {title:'NBA Playoffs TV',desc:124,credits:4,body:124,proofMedia:4,vimeo:true,press:1},
  'pride-nyc-dooh': {title:'Pride NYC DOOH',desc:269,credits:2,body:269,proofMedia:8,vimeo:false,press:0},
  'recipes-made-breezy': {title:'Recipes Made Breezy',desc:332,credits:4,body:332,proofMedia:7,vimeo:false,press:1},
  'sandisk-banners': {title:'SanDisk Banners',desc:52,credits:4,body:52,proofMedia:4,vimeo:true,press:0},
  'sandisk-datacenter': {title:'SanDisk DataCenter',desc:0,credits:3,body:0,proofMedia:7,vimeo:false,press:0},
  'spaces-launch-video': {title:'Spaces Launch Video',desc:0,credits:3,body:0,proofMedia:3,vimeo:false,press:0},
  'test-launch-project': {title:'Test Launch Project',desc:0,credits:0,body:0,proofMedia:0,vimeo:false,press:0},
  'texaco-brand-banners': {title:'Texaco Brand Banners',desc:0,credits:2,body:0,proofMedia:3,vimeo:true,press:0},
  'thegameawards': {title:'#TheGameAwards',desc:613,credits:0,body:613,proofMedia:3,vimeo:false,press:0},
  'transamerica-2': {title:'Transamerica',desc:648,credits:4,body:648,proofMedia:1,vimeo:false,press:0},
  'twitter-awards': {title:'Twitter Awards',desc:268,credits:2,body:268,proofMedia:2,vimeo:false,press:2},
  'twitter-is': {title:'Twitter Is',desc:204,credits:6,body:204,proofMedia:20,vimeo:false,press:0},
  'twitter-rebrand-launch-video': {title:'Twitter Rebrand',desc:275,credits:5,body:275,proofMedia:2,vimeo:true,press:1},
  'yahoo-fantasy-baseball-spring-training-activation': {title:'Yahoo Fantasy Baseball',desc:215,credits:3,body:215,proofMedia:5,vimeo:false,press:0},
  'yahoo-nfl-livestream-launch': {title:'Yahoo NFL Livestream',desc:247,credits:4,body:247,proofMedia:2,vimeo:false,press:0},
  'yahoo-world-cup-russia-coverage': {title:'Yahoo World Cup Russia',desc:51,credits:5,body:51,proofMedia:4,vimeo:false,press:0},
  'you-re-making-it-anthem-film': {title:'You\'re Making It',desc:159,credits:2,body:159,proofMedia:2,vimeo:true,press:3}
};

const newProjects = {
  'transamerica-2': {desc:2,credits:4,gallery:0,vimeo:false},
  'yahoo-world-cup-russia-coverage': {desc:1,credits:5,gallery:3,vimeo:false},
  'sandisk': {desc:2,credits:0,gallery:2,vimeo:false,merged:['sandisk-banners','sandisk-datacenter']},
  'alwaysproud': {desc:2,credits:6,gallery:3,vimeo:false},
  'bmc-it-for-the-win': {desc:1,credits:0,gallery:0,vimeo:false},
  'bmc-super-fy-me': {desc:2,credits:5,gallery:0,vimeo:false},
  'bmc-the-cloud': {desc:1,credits:4,gallery:3,vimeo:false},
  'chevron-canada-town-pantry': {desc:0,credits:0,gallery:0,vimeo:false},
  'citrix': {desc:1,credits:0,gallery:3,vimeo:false,merged:['citrix-html5-mobile','citrix-synergy','citrix-workspace']},
  'cool-effect-launch-video': {desc:0,credits:0,gallery:0,vimeo:false},
  'me-on-twitter': {desc:2,credits:7,gallery:2,vimeo:false},
  'blue-diamond-homepage-animation': {desc:0,credits:0,gallery:0,vimeo:false},
  'blue-diamond-olympic-sponsorship': {desc:0,credits:0,gallery:2,vimeo:false},
  'recipes-made-breezy': {desc:0,credits:0,gallery:0,vimeo:false},
  'texaco-brand-banners': {desc:1,credits:0,gallery:1,vimeo:false},
  'twitter-awards': {desc:0,credits:0,gallery:0,vimeo:false},
  '19-crimes-website': {desc:0,credits:0,gallery:0,vimeo:false},
  'chevron-home-team-sports': {desc:0,credits:0,gallery:1,vimeo:false},
  'communities-launch-video': {desc:0,credits:0,gallery:0,vimeo:false},
  'crystal-cruises-25th-anniversary': {desc:0,credits:0,gallery:1,vimeo:false},
  'music-of-breezeville-bandcamp': {desc:0,credits:0,gallery:0,vimeo:false},
  'pride-nyc-dooh': {desc:0,credits:0,gallery:0,vimeo:false},
  'thegameawards': {desc:2,credits:3,gallery:0,vimeo:false},
  'openai-apps-in-chatgpt-devday-2025': {desc:2,credits:0,gallery:0,vimeo:false,NEW:true},
  'openai-chatgpt-for-teachers-k12-launch': {desc:2,credits:0,gallery:0,vimeo:false,NEW:true},
  'apple-vision-pro-immersive-environment-wwdc24': {desc:0,credits:0,gallery:0,vimeo:false},
  'twitter-rebrand-launch-video': {desc:0,credits:0,gallery:6,vimeo:false},
  'you-re-making-it-anthem-film': {desc:1,credits:3,gallery:0,vimeo:false},
  'nba-playoffs-tv-commercials': {desc:1,credits:5,gallery:3,vimeo:false},
  'chevron-tv': {desc:0,credits:0,gallery:3,vimeo:false},
  'spaces-launch-video': {desc:1,credits:4,gallery:0,vimeo:false},
  'yahoo-nfl-livestream-launch': {desc:2,credits:5,gallery:0,vimeo:false},
  'yahoo-fantasy-baseball-spring-training-activation': {desc:1,credits:4,gallery:1,vimeo:false},
  'hack-week-2022': {desc:1,credits:5,gallery:0,vimeo:false},
  'twitter-is': {desc:2,credits:7,gallery:18,vimeo:false},
  'mama-i-made-it-ongoing-social-series': {desc:1,credits:3,gallery:0,vimeo:false},
  'condo-tv-commercial': {desc:1,credits:4,gallery:0,vimeo:false}
};

const mergedInto = {
  'sandisk-banners':'sandisk','sandisk-datacenter':'sandisk',
  'citrix-html5-mobile':'citrix','citrix-synergy':'citrix','citrix-workspace':'citrix'
};

console.log('=========================================');
console.log('   PORTFOLIO CONTENT AUDIT REPORT');
console.log('   Old (Cargo) vs New (Sanity)');
console.log('=========================================\n');

// 1. Missing projects
console.log('## 1. MISSING PROJECTS (on old site but not on new)');
const oldSlugs = Object.keys(oldProjects);
let missingCount = 0;
oldSlugs.forEach(s => {
  if (!newProjects[s] && !mergedInto[s]) {
    console.log('  MISSING: ' + s + ' (' + oldProjects[s].title + ')');
    missingCount++;
  }
});
if (missingCount === 0) console.log('  None — all projects accounted for (some merged)');
console.log('  Note: test-launch-project intentionally excluded\n');

// 2. Merged projects
console.log('## 2. MERGED PROJECTS');
console.log('  sandisk-banners + sandisk-datacenter → sandisk');
console.log('  citrix-html5-mobile + citrix-synergy + citrix-workspace → citrix\n');

// 3. New projects (not on old site)
console.log('## 3. NEW PROJECTS (not on old Cargo site)');
Object.keys(newProjects).forEach(s => {
  if (newProjects[s].NEW) console.log('  + ' + s);
});
console.log('');

// 4. Missing descriptions
console.log('## 4. MISSING DESCRIPTION (old had copy, new is empty/short)');
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s];
  const o = oldProjects[s];
  if (!n.NEW && o && o.desc > 20 && n.desc < 2) {
    console.log('  ✗ ' + s + ' — old had ' + o.desc + ' chars of description');
  }
});
console.log('');

// 5. Missing credits
console.log('## 5. MISSING CREDITS');
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s];
  const o = oldProjects[s];
  if (!n.NEW && o && o.credits > 0 && n.credits < 1) {
    console.log('  ✗ ' + s + ' — old had ' + o.credits + ' credits');
  }
});
// Check merged projects
['sandisk','citrix'].forEach(merged => {
  const n = newProjects[merged];
  if (n && n.credits < 1) {
    const sources = Object.entries(mergedInto).filter(([k,v]) => v === merged).map(([k]) => k);
    const totalOldCredits = sources.reduce((sum, s) => sum + (oldProjects[s]?.credits || 0), 0);
    if (totalOldCredits > 0) console.log('  ✗ ' + merged + ' (merged) — old sources had ' + totalOldCredits + ' total credits');
  }
});
console.log('');

// 6. Missing gallery/media
console.log('## 6. MISSING GALLERY CONTENT (old had proof media, new has no gallery)');
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s];
  const o = oldProjects[s];
  if (!n.NEW && o && o.proofMedia > 2 && n.gallery < 1) {
    console.log('  ✗ ' + s + ' — old had ' + o.proofMedia + ' media items');
  }
});
console.log('');

// 7. Lost Vimeo embeds
console.log('## 7. VIMEO EMBEDS NOT MIGRATED (old had Vimeo, new has no video)');
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s];
  const o = oldProjects[s];
  if (!n.NEW && o && o.vimeo && !n.vimeo && n.gallery < 1) {
    console.log('  ✗ ' + s + ' — had Vimeo embed on old site');
  }
});
console.log('');

// 8. Press links
console.log('## 8. PRESS LINKS TO CHECK');
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s];
  const o = oldProjects[s];
  if (!n.NEW && o && o.press > 0) {
    console.log('  ? ' + s + ' — old had ' + o.press + ' press/external links');
  }
});
console.log('');

// 9. Summary
let descMissing = 0, creditMissing = 0, galleryMissing = 0, vimeoMissing = 0;
Object.keys(newProjects).forEach(s => {
  const n = newProjects[s]; const o = oldProjects[s];
  if (!n.NEW && o) {
    if (o.desc > 20 && n.desc < 2) descMissing++;
    if (o.credits > 0 && n.credits < 1) creditMissing++;
    if (o.proofMedia > 2 && n.gallery < 1) galleryMissing++;
    if (o.vimeo && !n.vimeo && n.gallery < 1) vimeoMissing++;
  }
});
console.log('## SUMMARY');
console.log('  Old Cargo projects: ' + oldSlugs.length);
console.log('  New Sanity projects: ' + Object.keys(newProjects).length);
console.log('  Merged: 5 → 2');
console.log('  New (not on Cargo): 2');
console.log('  Missing descriptions: ' + descMissing);
console.log('  Missing credits: ' + creditMissing);
console.log('  Missing gallery content: ' + galleryMissing);
console.log('  Lost Vimeo embeds: ' + vimeoMissing);
