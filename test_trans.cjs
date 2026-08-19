const translations={'Naj':'The most', 'krajšia':'beautiful', 'Autentické tvárové terapie':'Authentic face therapies'}; 
const translationMap = new Map(); 
Object.keys(translations).forEach(k => translationMap.set(k.toLowerCase().trim(), translations[k])); 

function translateText(text) { 
  if (!text || typeof text !== 'string') return text; 
  let trimmed = text.trim(); 
  if (!trimmed) return text; 
  
  const lowerTrimmed = trimmed.toLowerCase(); 
  if (translationMap.has(lowerTrimmed)) { 
    let translated = translationMap.get(lowerTrimmed); 
    if (trimmed === trimmed.toUpperCase() && trimmed !== trimmed.toLowerCase()) { 
      translated = translated.toUpperCase(); 
    } 
    return text.replace(trimmed, translated); 
  } 
  
  let result = text; 
  let resultLower = result.toLowerCase(); 
  for (const [sk, en] of translationMap.entries()) { 
    if (resultLower.includes(sk)) { 
      const regex = new RegExp(sk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'); 
      result = result.replace(regex, (match) => { 
        if (match === match.toUpperCase() && match !== match.toLowerCase()) { 
          return en.toUpperCase(); 
        } 
        return en; 
      }); 
      resultLower = result.toLowerCase(); 
    } 
  } 
  return result; 
} 

console.log(translateText('NAJ')); 
console.log(translateText('  krajšia  ')); 
console.log(translateText('NAJ KRAJŠIA'));
