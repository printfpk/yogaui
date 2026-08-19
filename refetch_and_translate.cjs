const fs = require('fs');
const https = require('https');
const path = require('path');

const htmlFile = 'extracted_body.html';
let html = fs.readFileSync(htmlFile, 'utf-8');

// The original URLs to fetch (they are still in our old find_urls.cjs script or we can extract from the old html if we had it. Wait, the HTML now has /framer-scripts/ so we can't extract framerusercontent from it anymore!)
const scripts = [
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/rolldown-runtime.Dh6celcD.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/react.DC9rPG2o.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/framer._BVZjg_m.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/motion.acug_qdv.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/BqU6h-uOLBdoDzf_-qMslKrJvAwb4I48-vLUbUN5KpU.BQ42wjle.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/shared-lib.Cs2xkmYJ.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/Embed.Bbqdarkb.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/aFQbtbxkU.j415LkGE.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/DnAWuRU5N.gZ5C97WL.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/QuVHRyCCp.D_-jTuGQ.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/GXmrSBhSv.BseynKe1.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/lgezrqvwp.1C7qDNm_.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/rXCR7o5w0.C7h46OoY.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/Gsap.-JdBwr-V.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/gK4lAUttx.9iP7Tsdd.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/qmHMuUmzg.BIl3wKTW.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/duRzG8ErW.BjYF2uPK.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/RRqMFiLeI.DyyW1qSd.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/kupygRom6.CAZYxWNj.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/GXmrSBhSv.BdMbhDTX.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/RYB_fzPVr.BP6IatG5.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/ugrex5TWM.BisK9YRh.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/YMVwkZ9mP.hfzXdmuO.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/VzQ9BK31f.Bp5RYjLG.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/ZeX7KW4i61RCBpbHMH003QxUXIQrNyLEnF6WDtSHZSw.CuceqJsT.mjs',
  'https://framerusercontent.com/sites/1PBr3spJ62P1Ubx1DiTxVi/script_main.CYE4UGgc.mjs'
];

let translations = {
  "Menu": "Menu",
  "Rezervácie": "Reservations",
  "Žuffa Štúdio": "Žuffa Studio",
  "Úvodná stránka": "Home page",
  "Tvárové terapie": "Face therapies",
  "Certifikované salóny": "Certified salons",
  "Kontakt": "Contact",
  "Ochrana osobných údajov": "Privacy policy",
  "Prihlásenie do konta": "Log in to account",
  "Škola tváre": "Face school",
  "Workshopy": "Workshops",
  "Online kurzy": "Online courses",
  "Školenia pre profesionálov": "Training for professionals",
  "Eshop Natur-Life.sk": "Eshop Natur-Life.sk",
  "Naj": "The most",
  "krajšia": "beautiful",
  "verzia": "version",
  "samej": "of",
  "seba": "yourself",
  
  // Handled broken sentences
  "Krása vychádzajúca": "Beauty coming",
  "z prirodzenosti": "from naturalness",
  "SKÚSENOSTI S NAŠIMI TVÁROVÝMI TERAPIAMI": "EXPERIENCES WITH OUR FACE THERAPIES",

  "Objavte na sebe silu prirodzených techník omladenia, ktoré kombinujú starostlivú prácu s tvárou, relaxáciu a revitalizáciu s viditeľnými výsledkami.": "Discover the power of natural rejuvenation techniques that combine careful face work, relaxation, and revitalization with visible results.",
  "Pre všetkých, ktorí sa chcú naučiť správne techniky samomasáže, uvoľňovania tkanív a tejpovania, bez potreby profesionálneho certifikátu.": "For everyone who wants to learn the correct techniques of self-massage, tissue release, and taping, without the need for a professional certificate.",
  "Naučte sa techniky omladenia z pohodlia domova a doprajte svojej tvári starostlivosť, ktorá podporuje zdravie a vitalitu.": "Learn rejuvenation techniques from the comfort of your home and give your face the care that supports health and vitality.",
  "Školenia": "Training",
  "Pre kozmetičky, masérky a fyzioterapeutky, ktoré chcú rozšíriť svoju ponuku služieb a získať certifikát oprávňujúci poskytovať špecializované terapie.": "For beauticians, masseuses, and physiotherapists who want to expand their services and obtain a certificate to provide specialized therapies.",
  "Cesta k prirodzenej kráse je umením, pri ktorom vychádzame z hlbokej znalosti tvárovej jogy, masážnych terapií a ďalších metód, ktoré skutočne fungujú. Krása nie je len o tom, čo vidíme v zrkadle, ale o pocite, ktorý máme, keď sa na seba pozrieme.": "The path to natural beauty is an art based on deep knowledge of face yoga, massage therapies, and other methods that really work. Beauty is not just about what we see in the mirror, but about the feeling we get when we look at ourselves.",
  "Každá tvár je unikátna a zaslúži si osobitnú pozornosť. Pracujeme s vášňou, nadšením a úprimnou túžbou pomôcť každej a každému, kto chce cítiť a vidieť skutočnú zmenu na svojej tvári.": "Every face is unique and deserves special attention. We work with passion, enthusiasm, and a sincere desire to help everyone who wants to feel and see a real change in their face.",
  "Zmena je viditeľná aj po jednej masáži bez ohľadu na typ tváre i vek – je potrebné kombinovať správne techniky, odhadnúť potreby tváre a vedieť, čo treba posilniť alebo uvoľniť a zrelaxovať. Pochopením potrieb pleti a kombináciou tých správnych techník sa výsledky prejavia nielen na tvári, ale aj na sebavedomí.": "The change is visible even after a single massage regardless of face type and age - it's necessary to combine the right techniques, estimate the needs of the face, and know what to strengthen or release and relax. By understanding the needs of the skin and combining the right techniques, the results will show not only on the face but also in self-confidence.",
  "“Tvárovú jogu a prirodzené techniky omladenia som objavovala po celom svete. Získala som certifikáty od najlepších odborníkov, aby som mohla prinášať to najúčinnejšie, čo ponúka svet prirodzeného omladenia.”": "“I discovered face yoga and natural rejuvenation techniques all over the world. I obtained certificates from the best experts so I could bring the most effective things the world of natural rejuvenation has to offer.”",
  "Eva Žuffa": "Eva Žuffa",
  "lektorka tvárovej jogy a prirodzených techník omladenia tváre": "instructor of face yoga and natural face rejuvenation techniques",
  "Objavte produkty pre prirodzenú krásu": "Discover products for natural beauty",
  "V našom e-shope nájdete starostlivo vybrané produkty – organická kozmetika, ajurvédske oleje, tejpy a ďalšie doplnky pre starostlivosť, ktoré podporia vašu cestu ku kráse.": "In our e-shop you will find carefully selected products - organic cosmetics, Ayurvedic oils, tapes, and other care accessories that will support your journey to beauty.",
  "Salóny s certifikátom od Evy Žuffa poskytujú terapie prirodzeného omladenia, ktoré spájajú odbornosť, kvalitu a individuálnu starostlivosť o vašu pokožku.": "Salons certified by Eva Žuffa provide natural rejuvenation therapies that combine expertise, quality, and individual care for your skin.",
  
  // Quotes stripped for these
  "Moja prvá návšteva a rozhodne nie posledná. Veľmi príjemná atmosféra, krásne priestory a výnimočne milý personál. Všetko pôsobilo profesionálne a zároveň uvoľnene. Odporúčam každému, kto túži po kvalitnom relaxe a prirodzenej kráse.": "My first visit and definitely not the last. Very pleasant atmosphere, beautiful premises, and exceptionally nice staff. Everything seemed professional yet relaxed. I recommend it to anyone who desires quality relaxation and natural beauty.",
  "Jedno z najlepších štúdií tvárovej masáže, aké poznám – nielen v Žiline, ale na celom Slovensku. Skvelý, milý a pozorný kolektív, výborné výsledky a profesionálny prístup. Chodím pravidelne a vždy odchádzam maximálne spokojná.": "One of the best face massage studios I know – not only in Žilina, but in all of Slovakia. Great, nice, and attentive team, excellent results, and a professional approach. I go regularly and always leave fully satisfied.",
  "Ste čistý zázrak. Chodila som na masáže tváre pravidelne, ale to, čo ste urobili vy…neskutočné. Teším sa už na ďalšiu návštevu. Žiadne kruhy pod očami, zväčšené krásne pery, oddýchnutá tvár, ľahkosť a jemnosť.": "You are a pure miracle. I went to face massages regularly, but what you did... unreal. I'm already looking forward to my next visit. No dark circles under the eyes, enlarged beautiful lips, rested face, lightness, and softness.",
  "Včera som bola u vás na tvárovej masáži a dnes ráno som skoro odpadla. Wau! Fakt som nečakala až taký efekt. Tvár je plnšia, pevnejšia, vypnutejšia, svaly na lícach vidím, že existujú. Teším sa na budúce a už odporúčam, kade chodím.": "Yesterday I had a face massage with you and this morning I almost fainted. Wow! I really didn't expect such an effect. The face is fuller, firmer, tighter, I can see that cheek muscles exist. I'm looking forward to next time and I already recommend it wherever I go.",
  "Skvelé miesto s profesionálnym prístupom. Dievčatá sú milé, ochotné a zároveň odborníčky vo svojej oblasti. Ponúkajú moderné metódy omladenia a vedia pomôcť aj s problémami čeľustného kĺbu. Oceňujem ich prístup a kvalitu poskytovaných služieb.": "Great place with a professional approach. The girls are nice, helpful, and at the same time experts in their field. They offer modern rejuvenation methods and can also help with jaw joint problems. I appreciate their approach and the quality of services provided.",
  
  // Fixing the escaped quotes in this one manually
  "Štúdio je úžasné, prostredie krásne. Tvár sa mi okamžite po masáži rozžiari a krásne uvoľní. Používam aj pleťovú kozmetiku, ktorú mi Eva vždy \\\"vyskladá\\\" podľa toho, čo moja pleť aktuálne potrebuje.": "The studio is amazing, the environment is beautiful. My face instantly glows and beautifully relaxes after the massage. I also use skin cosmetics, which Eva always 'assembles' for me according to what my skin currently needs.",
  
  "Každý kurz je viac než len učenie – je to cesta, ktorá otvára dvere k novým možnostiam. Eva je inšpiratívna líderka, ktorá s láskou zdieľa svoje bohaté skúsenosti. Jej salón spája profesionalitu s priateľskou atmosférou. Podpora od Evy mi otvorila nové profesijné horizonty.": "Every course is more than just learning - it's a journey that opens doors to new possibilities. Eva is an inspiring leader who lovingly shares her rich experience. Her salon combines professionalism with a friendly atmosphere. Eva's support has opened new professional horizons for me.",
  
  "Zanechajte nám recenziu aj vy!": "Leave us a review too!",
  "Cítili ste sa u nás dobre? Podeľte sa s vašim zážitkom a zanechajte nám recenziu na Google.": "Did you feel good with us? Share your experience and leave us a review on Google.",
  "Napíšte nám recenziu na Google": "Write us a review on Google",
  "Telefón": "Phone",
  "Po-Pi, 8:00 - 20:00": "Mon-Fri, 8:00 - 20:00",
  "Kde nás nájdete?": "Where to find us?",
  "Žuffa Štúdio  Obchodná 3D, 01018 Žilina": "Žuffa Studio  Obchodná 3D, 01018 Žilina",
  "Navigovať": "Navigate",
  "Nastavenia cookies": "Cookie settings",
  "Autentické tvárové terapie navrhnuté pre prirodzené omladenie. Tvárové terapie a Škola tváre vytvorené Evou Žuffa prinášajú to najkvalitnejšie, čo v oblasti prirodzeného omladenia existuje. Prebuďte svoju prirodzenú krásu.": "Authentic face therapies designed for natural rejuvenation. Face therapies and Face school created by Eva Žuffa bring the highest quality that exists in the field of natural rejuvenation. Awaken your natural beauty.",
  "Krása vychádzajúca z prirodzenosti": "Beauty coming from naturalness",
  "Sila dotyku": "The power of touch"
};

// SORT translations by length descending so longer sentences are replaced first
const sortedEntries = Object.entries(translations).sort((a, b) => b[0].length - a[0].length);

const scriptsDir = path.join(__dirname, 'public', 'framer-scripts');
if (!fs.existsSync(scriptsDir)) {
  fs.mkdirSync(scriptsDir, { recursive: true });
}

function downloadScript(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function translateContent(content) {
  let modified = content;
  for (const [sk, en] of sortedEntries) {
    const skRegex = sk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Replace exact text
    modified = modified.replace(new RegExp(skRegex, 'g'), en);
    // Replace uppercase versions
    modified = modified.replace(new RegExp(skRegex.toUpperCase(), 'g'), en.toUpperCase());
  }
  return modified;
}

async function run() {
  for (const url of scripts) {
    console.log('Downloading', url);
    const filename = path.basename(url);
    const localPath = path.join(scriptsDir, filename);
    
    try {
      const content = await downloadScript(url);
      const translated = translateContent(content);
      
      let finalContent = translated;
      const innerUrls = finalContent.match(/https:\/\/framerusercontent\.com\/sites\/[^"'\s>]+.mjs/g) || [];
      for (const inner of innerUrls) {
        finalContent = finalContent.replace(inner, './' + path.basename(inner));
      }
      
      fs.writeFileSync(localPath, finalContent);
    } catch (e) {
      console.error('Failed to download', url, e);
    }
  }
  console.log('Done redownloading and translating scripts.');
}

run();
