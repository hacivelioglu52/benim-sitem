/* Toolbox (iş başı konuşması): kısa, resimli konu kartları.
   Telefonda kaydırmalı gösterim + A4 yazdırma (resimli sorularla). Hiçbir kaydı YAZMAZ.
   Resimler bu dosyadaki sade çizimlerdir (hazır fotoğraf/telifli görsel yok). Konu verisi: toolboxveri.js */
window.Toolbox=(function(){
  var R='#d0342c',Y='#f2b600',B='#1f5fbf',G='#1e8a4c',D='#222',GR='#4a5560';
  var IK={
    uyari:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><rect x="45" y="34" width="10" height="30" rx="5" fill="#111"/><circle cx="50" cy="75" r="6" fill="#111" />',
    yasak:'<circle cx="50" cy="50" r="42" fill="#fff" /><circle cx="50" cy="50" r="42" fill="none" stroke="#c8102e" stroke-width="9"/><path d="M20.5 20.5 L79.5 79.5" stroke="#c8102e" stroke-width="9"/>',
    zorunlu:'<circle cx="50" cy="50" r="46" fill="#005da8" /><rect x="43" y="18" width="14" height="42" rx="7" fill="#fff"/><circle cx="50" cy="75" r="8" fill="#fff" />',
    cikis:'<rect x="6" y="6" width="88" height="88" rx="6" fill="#00875a"/><rect x="52" y="16" width="30" height="68" rx="0" fill="#fff"/><circle cx="44" cy="28" r="8" fill="#00875a" /><circle cx="44" cy="28" r="7" fill="#fff" /><path d="M42 40 L36 58 L48 68 L46 82 M36 58 L22 74 M42 40 L58 46 M42 40 L28 42 L20 52" fill="none" stroke="#00875a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 40 L36 58 L48 68 L46 82 M36 58 L22 74 M42 40 L58 46 M42 40 L28 42 L20 52" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
    ilkyardim:'<rect x="6" y="6" width="88" height="88" rx="6" fill="#00875a"/><path d="M38 18 H62 V38 H82 V62 H62 V82 H38 V62 H18 V38 H38Z" fill="#fff" />',
    yangin:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><g transform="translate(50 58) scale(0.9)"><path d="M2 -26 C8 -12 20 -8 17 8 C15 19 8 24 0 24 C-10 24 -18 17 -17 6 C-16 -3 -9 -5 -8 -14 C-4 -10 -3 -7 -2 -4 C3 -10 4 -18 2 -26Z" fill="#111" /></g><rect x="28" y="80" width="44" height="4" rx="0" fill="#111"/>',
    elektrik:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M55 28 L38 58 H49 L42 78 L50 74 L45 84 L44 68 L47 72 L54 62 H43 Z" fill="#111" /><path d="M56 30 L42 56 H54 L47 72 L53 70 L44 83 L42 68 L47 70 L50 62 H38 Z" fill="#111" />',
    goz:'<path d="M4 50 C14 28 36 28 46 50 C36 72 14 72 4 50Z" fill="#fff" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><circle cx="25" cy="50" r="10" fill="'+B+'"/><circle cx="25" cy="50" r="4.5" fill="'+D+'"/><path d="M54 50 C64 28 86 28 96 50 C86 72 64 72 54 50Z" fill="#fff" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><circle cx="75" cy="50" r="10" fill="'+B+'"/><circle cx="75" cy="50" r="4.5" fill="'+D+'"/>',
    kask:'<circle cx="50" cy="50" r="46" fill="#005da8" /><path d="M20 58 C20 34 34 24 50 24 C66 24 80 34 80 58Z" fill="#fff" /><rect x="14" y="58" width="72" height="9" rx="4" fill="#fff"/><path d="M50 24 V44" fill="none" stroke="#005da8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    eldiven:'<circle cx="50" cy="50" r="46" fill="#005da8" /><path d="M34 80 V58 L24 44 C22 37 30 35 34 40 L40 48 V26 C40 20 48 20 48 26 V44 V21 C49 15 57 15 57 21 V44 V26 C57 20 65 20 65 26 V50 L68 44 C70 38 78 40 76 47 L68 66 V80Z" fill="#fff" />',
    merdiven:'<path d="M30 92 L40 8 M70 92 L60 8" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M32 75 H68 M34.4 55 H65.6 M36.8 35 H63.2 M39.2 15 H60.8" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
    kayma:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><circle cx="61" cy="48" r="6" fill="#111" /><path d="M56 56 L45 68 L58 72 L62 82 M45 68 L30 64 M54 58 L40 52 M56 58 L68 66" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 82 H52" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    makine:'<g transform="translate(50 50)"><g fill="'+GR+'"><rect x="-7" y="-46" width="14" height="16"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(45)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(90)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(135)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(180)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(225)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(270)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(315)"/><circle r="34"/></g><circle r="12" fill="#fff"/></g>',
    elaleti:'<g transform="rotate(-40 50 50)"><rect x="43" y="34" width="14" height="60" rx="6" fill="'+GR+'"/><path d="M30 6 H70 V26 L58 38 H42 L30 26Z" fill="'+GR+'"/><rect x="44" y="4" width="12" height="20" fill="#fff"/></g>',
    soguk:'<g stroke="'+B+'" stroke-width="6" stroke-linecap="round"><path d="M50 8 V92 M14 29 L86 71 M14 71 L86 29"/><path d="M42 16 L50 24 L58 16 M42 84 L50 76 L58 84 M18 38 L28 36 L26 26 M82 62 L72 64 L74 74 M18 62 L28 64 L26 74 M82 38 L72 36 L74 26" fill="none" stroke-width="4"/></g>',
    ilac:'<g transform="rotate(-40 50 50)"><rect x="12" y="34" width="76" height="32" rx="16" fill="#fff"/><path d="M50 34 H72 A16 16 0 0 1 72 66 H50Z" fill="'+R+'"/><rect x="12" y="34" width="76" height="32" rx="16" fill="none" stroke="'+D+'" stroke-width="4"/></g>',
    alkol:'<rect x="42" y="10" width="16" height="24" rx="3" fill="'+G+'"/><path d="M42 32 C28 44 30 52 30 62 V88 H70 V62 C70 52 72 44 58 32Z" fill="'+G+'"/><rect x="34" y="56" width="32" height="20" fill="#fff" opacity=".85"/><circle cx="50" cy="50" r="40" fill="none" stroke="'+R+'" stroke-width="8"/><path d="M22 78 L78 22" stroke="'+R+'" stroke-width="8"/>',
    gozyikama:'<rect x="6" y="6" width="88" height="88" rx="6" fill="#00875a"/><path d="M20 42 C32 28 56 28 68 42 C56 56 32 56 20 42Z" fill="#fff" /><circle cx="44" cy="42" r="7" fill="#00875a" /><path d="M24 66 H64 C62 80 26 80 24 66Z" fill="#fff" /><path d="M38 64 L40 56 M50 64 L48 56" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 20 h10 v24 h8 v10 h-26 v-10 h8Z" fill="#fff" />',
    toplanma:'<rect x="6" y="6" width="88" height="88" rx="6" fill="#00875a"/><circle cx="38" cy="36" r="6" fill="#fff" /><rect x="32" y="44" width="12" height="14" rx="4" fill="#fff"/><circle cx="62" cy="36" r="6" fill="#fff" /><rect x="56" y="44" width="12" height="14" rx="4" fill="#fff"/><circle cx="50" cy="50" r="6" fill="#fff" /><rect x="44" y="58" width="12" height="14" rx="4" fill="#fff"/><path d="M14 14 H32 L27 19 L36 28 L28 36 L19 27 L14 32Z" fill="#fff" /><path d="M86 14 H68 L73 19 L64 28 L72 36 L81 27 L86 32Z" fill="#fff" /><path d="M14 86 H32 L27 81 L36 72 L28 64 L19 73 L14 68Z" fill="#fff" /><path d="M86 86 H68 L73 81 L64 72 L72 64 L81 73 L86 68Z" fill="#fff" />',
    rapor:'<rect x="18" y="14" width="64" height="78" rx="6" fill="#fff" stroke="'+D+'" stroke-width="5"/><rect x="36" y="6" width="28" height="16" rx="5" fill="'+GR+'"/><path d="M30 44 H70 M30 58 H70 M30 72 H52" stroke="'+GR+'" stroke-width="5" stroke-linecap="round"/>',
    saniye:'<circle cx="50" cy="56" r="34" fill="#fff" stroke="'+D+'" stroke-width="6"/><rect x="44" y="8" width="12" height="10" rx="2" fill="'+D+'"/><path d="M50 56 V32" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/><path d="M50 56 L64 64" stroke="'+D+'" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="56" r="5" fill="'+D+'"/>',
    sifir:'<circle cx="50" cy="50" r="42" fill="'+G+'"/><text x="50" y="68" font-size="56" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial,sans-serif">0</text>',
    kutu:'<path d="M14 40 L50 26 L86 40 V80 L50 92 L14 80Z" fill="#c8924d" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M14 40 L50 54 L86 40 M50 54 V92" stroke="'+D+'" stroke-width="4" fill="none"/><path d="M50 4 V22 M42 12 L50 4 L58 12" stroke="'+G+'" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    bariyer:'<rect x="10" y="30" width="8" height="62" fill="'+GR+'"/><rect x="82" y="30" width="8" height="62" fill="'+GR+'"/><rect x="18" y="38" width="64" height="18" fill="#fff"/><path d="M22 38 H34 L26 56 H14Z M44 38 H56 L48 56 H36Z M66 38 H78 L70 56 H58Z" fill="'+R+'"/><rect x="18" y="38" width="64" height="18" fill="none" stroke="'+R+'" stroke-width="3"/>',
    kazi:'<rect x="4" y="38" width="92" height="56" fill="#b98550"/><path d="M26 38 H74 L66 82 H34Z" fill="#4b3320"/><path d="M4 38 H96" stroke="'+D+'" stroke-width="4"/><path d="M14 16 L26 38 M50 12 L50 38 M86 16 L74 38" stroke="'+R+'" stroke-width="5"/><rect x="8" y="12" width="84" height="8" fill="'+Y+'" stroke="'+D+'" stroke-width="3"/>',
    forklift:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><rect x="38" y="58" width="26" height="16" rx="2" fill="#111"/><path d="M42 58 V46 H56 L62 58" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 40 V78 H20" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="77" r="6" fill="#111" /><circle cx="61" cy="77" r="6" fill="#111" />',
    el:'<path d="M30 90 V52 L24 38 C22 32 30 30 33 36 L38 46 V20 C38 14 46 14 46 20 V42 V16 C46 10 54 10 54 16 V42 V20 C54 14 62 14 62 20 V46 L66 38 C68 32 76 35 74 41 L70 62 C68 78 64 90 60 90Z" fill="#f1c9a5" stroke="'+D+'" stroke-width="3" stroke-linejoin="round"/>',
    kisi:'<circle cx="50" cy="26" r="14" fill="#f1c9a5" stroke="'+D+'" stroke-width="3"/><path d="M24 90 V62 C24 46 36 42 50 42 C64 42 76 46 76 62 V90Z" fill="'+B+'" stroke="'+D+'" stroke-width="3"/>',
    onay:'<circle cx="50" cy="50" r="44" fill="'+G+'"/><path d="M26 52 L43 68 L75 34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    hata:'<circle cx="50" cy="50" r="44" fill="'+R+'"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
    termo:'<rect x="40" y="8" width="20" height="56" rx="10" fill="#fff" stroke="'+D+'" stroke-width="5"/><circle cx="50" cy="74" r="17" fill="'+B+'" stroke="'+D+'" stroke-width="5"/><rect x="46" y="30" width="8" height="44" fill="'+B+'"/><path d="M68 20 H80 M68 34 H76 M68 48 H80" stroke="'+GR+'" stroke-width="4" stroke-linecap="round"/>',
    soru:'<circle cx="50" cy="50" r="42" fill="'+B+'"/><text x="50" y="68" font-size="56" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial,sans-serif">?</text>',
    sigara:'<circle cx="50" cy="50" r="42" fill="#fff" /><rect x="20" y="52" width="48" height="9" rx="0" fill="#111"/><rect x="71" y="52" width="4" height="9" rx="0" fill="#111"/><rect x="78" y="52" width="4" height="9" rx="0" fill="#111"/><path d="M72 46 C72 38 80 40 78 30" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="50" r="42" fill="none" stroke="#c8102e" stroke-width="9"/><path d="M20.5 20.5 L79.5 79.5" stroke="#c8102e" stroke-width="9"/>',
    zehir:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M36 52 C36 36 64 36 64 52 C64 58 60 60 58 62 V68 H42 V62 C40 60 36 58 36 52Z" fill="#111" /><circle cx="44" cy="52" r="4" fill="#ffd100" /><circle cx="56" cy="52" r="4" fill="#ffd100" /><path d="M32 72 L68 84 M68 72 L32 84" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    patlayici:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M50 40 L55 56 L70 48 L63 62 L78 68 L60 70 L66 82 L52 73 L42 84 L42 71 L24 74 L38 64 L28 52 L45 58Z" fill="#111" />',
    lazer:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><circle cx="56" cy="66" r="5" fill="#111" /><path d="M56 50 V56 M56 76 V82 M66 66 H76 M63 59 L70 52 M63 73 L69 79 M49 59 L43 53 M49 73 L43 79 M24 66 H46" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    sicak:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M36 66 C30 58 42 54 36 46 M50 66 C44 58 56 54 50 44 M64 66 C58 58 70 54 64 46" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="28" y="73" width="44" height="7" rx="0" fill="#111"/>',
    biyo:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="52" r="11" fill="none" stroke="#111" stroke-width="5"/><circle cx="39" cy="71" r="11" fill="none" stroke="#111" stroke-width="5"/><circle cx="61" cy="71" r="11" fill="none" stroke="#111" stroke-width="5"/><circle cx="50" cy="65" r="5" fill="#111" />',
    asindirici:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><g transform="rotate(35 40 46)"><rect x="34" y="34" width="12" height="24" rx="3" fill="#111"/></g><g transform="translate(34 66) scale(0.7)"><path d="M0 -10 C5 -2 7 1 7 4 A7 7 0 0 1 -7 4 C-7 1 -5 -2 0 -10Z" fill="#111" /></g><g transform="rotate(-35 64 46)"><rect x="58" y="34" width="12" height="24" rx="3" fill="#111"/></g><g transform="translate(66 64) scale(0.7)"><path d="M0 -10 C5 -2 7 1 7 4 A7 7 0 0 1 -7 4 C-7 1 -5 -2 0 -10Z" fill="#111" /></g><rect x="22" y="78" width="20" height="5" rx="0" fill="#111"/><path d="M54 76 C62 72 72 72 80 78 V83 H54Z" fill="#111" />',
    kimyasal:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M43 38 H57 V42 H55 V54 L70 80 H30 L45 54 V42 H43Z" fill="#111" /><circle cx="48" cy="70" r="3" fill="#ffd100" /><circle cx="56" cy="74" r="2.5" fill="#ffd100" />',
    basinc:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><rect x="40" y="44" width="20" height="40" rx="8" fill="#111"/><rect x="46" y="36" width="8" height="10" rx="0" fill="#111"/><path d="M28 50 L36 55 M72 50 L64 55 M26 64 H34 M74 64 H66" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    vinc:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M34 82 V40 H72 M34 40 L46 32 L72 40 M64 40 V60" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="60" width="16" height="13" rx="0" fill="#111"/><path d="M24 83 H46" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    kapali:'<path d="M50 6 L96 88 H4 Z" fill="#ffd100" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M26 80 V62 C26 40 74 40 74 62 V80" fill="none" stroke="#111" stroke-width="6"/><circle cx="50" cy="61" r="6" fill="#111" /><path d="M50 68 V78 M42 74 L50 70 L58 74" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    platform:'<path d="M22 82 H78" fill="none" stroke="#4a5560" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="86" r="7" fill="#111" /><circle cx="70" cy="86" r="7" fill="#111" /><path d="M30 76 L70 58 M70 76 L30 58 M30 58 L70 40 M70 58 L30 40" fill="none" stroke="#4a5560" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="32" width="56" height="8" rx="2" fill="#ffd100"/><path d="M24 32 V14 H76 V32" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="17" r="6" fill="#005da8" /><path d="M50 23 V32" fill="none" stroke="#005da8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
    arac:'<path d="M8 66 V48 L22 44 L32 28 H66 L80 44 L92 48 V66Z" fill="#005da8" /><path d="M36 32 H48 V44 H28Z" fill="#fff" /><path d="M53 32 H63 L73 44 H53Z" fill="#fff" /><circle cx="28" cy="68" r="11" fill="#111" /><circle cx="72" cy="68" r="11" fill="#111" /><circle cx="28" cy="68" r="4" fill="#fff" /><circle cx="72" cy="68" r="4" fill="#fff" />',
    kulak:'<circle cx="50" cy="50" r="46" fill="#005da8" /><circle cx="50" cy="52" r="21" fill="#fff" /><path d="M27 54 C27 16 73 16 73 54" fill="none" stroke="#fff" stroke-width="6"/><rect x="19" y="46" width="14" height="26" rx="6" fill="#fff"/><rect x="67" y="46" width="14" height="26" rx="6" fill="#fff"/>',
    maske:'<circle cx="50" cy="50" r="46" fill="#005da8" /><circle cx="50" cy="42" r="23" fill="#fff" /><path d="M33 52 L50 46 L67 52 L62 74 C56 80 44 80 38 74Z" fill="#005da8" stroke="#fff" stroke-width="4"/><circle cx="40" cy="66" r="6" fill="#fff" /><circle cx="60" cy="66" r="6" fill="#fff" /><path d="M33 52 L26 40 M67 52 L74 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    siper:'<circle cx="50" cy="50" r="46" fill="#005da8" /><circle cx="50" cy="52" r="20" fill="#fff" /><path d="M24 32 H76 L70 74 C60 86 40 86 30 74Z" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="4"/><rect x="22" y="24" width="56" height="11" rx="4" fill="#fff"/>',
    gozluk:'<circle cx="50" cy="50" r="46" fill="#005da8" /><g fill="none" stroke="#fff" stroke-width="6"><rect x="17" y="38" width="29" height="24" rx="10"/><rect x="54" y="38" width="29" height="24" rx="10"/><path d="M46 46 Q50 42 54 46 M17 46 L8 40 M83 46 L92 40"/></g>',
    ayakkabi:'<circle cx="50" cy="50" r="46" fill="#005da8" /><path d="M28 24 H50 V48 C56 56 66 58 76 60 C84 62 84 70 82 72 H28Z" fill="#fff" /><rect x="28" y="75" width="54" height="7" rx="0" fill="#fff"/>',
    kaynak:'<circle cx="50" cy="50" r="46" fill="#005da8" /><path d="M26 24 C40 14 60 14 74 24 V62 C66 80 34 80 26 62Z" fill="#fff" /><rect x="34" y="40" width="32" height="14" rx="2" fill="#005da8"/>',
    sondurucu:'<rect x="6" y="6" width="88" height="88" rx="6" fill="#c8102e"/><rect x="38" y="34" width="24" height="52" rx="9" fill="#fff"/><rect x="44" y="24" width="12" height="12" rx="0" fill="#fff"/><path d="M44 24 H62 M44 30 C30 30 28 44 28 58" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(77 66) scale(0.6)"><path d="M2 -26 C8 -12 20 -8 17 8 C15 19 8 24 0 24 C-10 24 -18 17 -17 6 C-16 -3 -9 -5 -8 -14 C-4 -10 -3 -7 -2 -4 C3 -10 4 -18 2 -26Z" fill="#fff" /></g>',
    sarkis:'<path d="M20 20 H80 M30 20 V70 M70 20 V70" stroke="'+GR+'" stroke-width="6" stroke-linecap="round"/><path d="M30 70 H70" stroke="'+GR+'" stroke-width="6"/>'
  };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function ik(k,w){ w=w||64; return '<svg viewBox="0 0 100 100" width="'+w+'" height="'+w+'" role="img" aria-label="'+esc(k)+'" xmlns="http://www.w3.org/2000/svg">'+(IK[k]||IK.uyari)+'</svg>'; }

  var HARF=['A','B','C','D'];
  var MO=' saniye alkol isaret ramak yuzey kacis gozyikama kazalar algin yeniisci tertip uzatmakablosu carpilma merdiven kazaraporlama tehlikebilinci stres arkadasgozet ofis ofisuygulama ofisyaralanma tutumdavranis acilhazirlik tertip2 deprem bel merdivenyol esaka kazamaliyeti vardiya yanginonleme yanginkapisi sondurucusinif kiyafet ceptelefonu carpilmailkyardim merdivenkontrol onaliskanlik bilgisayar isayakkabisi takimcantasi tekrarhareket elektriklialet dermatit ilkyardimhazirlik geriyuru sagduyu oneri amireiletme kusgribi kesikyanik bireyselkalite ilkyardimcantasi yeniyil agirtorba alcakis acilkaza kacisplani adimdikkat herkessorumlu riskalma yaziliprogram tatil ucnokta asirisicak sogukhava kararin gozemniyet kazaegilimi dusmeonleme bicak istifleme palet ilkyardim ';
  var SK=[['Mağaza / ofis ziyareti (seçme konular)','mo'],['Tümü',''],['Mağaza / giyim','magaza'],['Yemek / mutfak','yemek'],['Sanayi / şantiye','sanayi'],['Okul / eğitim kurumu','okul']];
  /* Başlıklar: yeni konu eklenince id'si buraya yazılır; yazılmayan "Diğer" altında görünür. */
  var KAT=[
    ['Okul ve öğrenci güvenliği','okulmerdiven okulservistb okullabtb okulsportb okulkantintb okultahliyetb'],
    ['Yangın, yanıcılar ve kaynak','kaynak lpg benzin benzinbidonu galvaniz kaynakyangini yanginonleme yanginkapisi sondurucusinif parlayicisivi boskap yangingozcusu alevgeritepme isitici asetilen aracyangini oksiasetilen akaryakit dumandedektoru sondurucukullanim'],
    ['Elektrik','yuksekvoltaj uzatmakablosu carpilma temelelektrik carpilmailkyardim kilitleme santiyeelektrik elektriklialet elektriktesti vinchat kablotamiri statik uzatmalambasi jenerator havaihat elektrikvaka'],
    ['Yüksekte çalışma, düşme ve zemin','yuzey merdiven platform basyaralanma ucnokta merdivenyol korkuluk dusencisim dusmeonleme ismakinesi merdivenkontrol emniyetkemeri iskele geriyuru dosemebosluk dususdurdurma ankraj kemerkontrol kazicukur adimdikkat ahsapiskele'],
    ['Kimyasal, gaz ve kapalı alan','karbonmonoksit aseton metalsivi gazlar benzen metilenklorur izosiyanat sulfurik kapalialan cozucu solunum yikamatanki yarimyuz kapaligiris camelyafi kartuslumaske akusarji dermatit asindirici kumlama havalandirma azot varilkaldirma silikatozu mgbf asbest kimyasalgenel tehlikelimadde kursun h2s'],
    ['Makine ve el aletleri','makine elaleti atolye enjeksiyon elaleti2 dairetestere makinekoruyucu iyikoruyucu cekic basinclihava makinedusun takimcantasi havalialet ekipmanrapor buharyikama hortumsavrulma bicak uzuvkopmasi titresim kisiselalet zincirlitestere zimpara hidrolikhortum atolyeolay sikmatabancasi civicakma'],
    ['Kaldırma, araç ve iş makinesi','ekipman aracbakimi forkliftolum vincbom ikikere forkliftkaldirma torba ceptelefonu palet istifleme havadakiyuk dengeagirligi agirekipman yolhava betonpompasi sahatrafigi vincisareti vincguvenligi zincirvinc takozlama vinctehlike yukleyici sapanlama guvenlisurus yukkamyonu kisahazirlik dugumluhalat mobilvinc krikopehlivan'],
    ['KKD: göz, kulak, baş','gozluk kkd gorus gozyaralanma isitme lazer gunesgozlugu gurultuseviye isitme2 eller gozemniyet kiyafet baret isayakkabisi eldivensecimi kulaksecimi kkdson kulaktikaci'],
    ['Sağlık, ergonomi ve ofis','alkol algin sogukhava kanyolu stres asirisicak tatil bel ofis ofisuygulama ofisyaralanma vardiya bilgisayar tekrarhareket hayvanbocek kusgribi surucubel kesikyanik ilkyardimcantasi agirtorba alcakis hijyen ramazan karkuremek kisiselergonomi receteisiz'],
    ['Acil durum ve ilk yardım','kacis gozyikama acilhazirlik deprem ilkyardimhazirlik acilkaza kacisplani'],
    ['Tertip, işaret ve şantiye','isaret barikat kazi tertip tertip2 koridor civilitahta betonduvar cocuklar trafikyonlendirme dorttehlike halkacikalan aydinlatma kalipsokum'],
    ['Davranış, kaza ve güvenlik kültürü','saniye ramak kazalar sifir ucuz yeniisci ucoge ramakneyapmali kazaraporlama tehlikebilinci tutum cirpinmak arkadasgozet guvensizhareket pismanlik riskalma yaziliprogram herkessorumlu tutumdavranis kararin kazaegilimi esaka kazamaliyeti onaliskanlik yesilel yenisaha oneri sagduyu amireiletme bireyselkalite yeniyil kazamihata guvenliktoplanti dortanlam kazalargenel']
  ];
  function katBul(id){ for(var i=0;i<KAT.length;i++) if((' '+KAT[i][1]+' ').indexOf(' '+id+' ')>=0) return i; return KAT.length; }
  function veri(){ return (window.ToolboxVeri&&window.ToolboxVeri.konular)||[]; }
  function bul(id){ var K=veri(); for(var i=0;i<K.length;i++) if(K[i].id===id) return K[i]; return null; }

  /* ---------- liste ---------- */
  function liste(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Toolbox (iş başı konuşması)','Konuyu seç: telefonda kaydır, ya da A4 yazdır. Her konuda resim, kısa anlatım ve resimli sorular var.',[['Eğitim','#egitim']]);
    var lf=E('label','form-alan'); lf.appendChild(E('span',null,'Kime / nerede')); var sf=document.createElement('select');
    SK.forEach(function(x,i){ var o=E('option',null,x[0]); o.value=String(i); sf.appendChild(o); }); lf.appendChild(sf); ana.appendChild(lf);
    var la=E('label','form-alan'); la.appendChild(E('span',null,'Konu ara')); var ara=document.createElement('input'); ara.type='search'; ara.placeholder='Örn. yangın, merdiven, gürültü'; ara.style.cssText='width:100%;box-sizing:border-box;padding:12px;font-size:1em;border:1px solid #ccd;border-radius:10px'; la.appendChild(ara); ana.appendChild(la);
    var lk=E('label','form-alan'); lk.appendChild(E('span',null,'Başlık')); var sk=document.createElement('select'); var adlar=KAT.map(function(x){ return x[0]; }).concat(['Diğer']);
    [['Tüm başlıklar','']].concat(adlar.map(function(x,i){ return [x,String(i)]; })).forEach(function(x){ var o=E('option',null,x[0]); o.value=x[1]; sk.appendChild(o); }); lk.appendChild(sk); ana.appendChild(lk);
    var sayi=E('p','not',''); ana.appendChild(sayi);
    var g=E('div'); ana.appendChild(g);
    function satirKart(k){
      var a=E('a','ana-kart'); a.href='#toolbox/'+k.id; a.style.cssText+=';display:flex;flex-direction:row;align-items:center;gap:12px;text-align:left';
      var im=E('span'); im.innerHTML=ik(k.i,48); im.style.flex='0 0 48px'; a.appendChild(im);
      var tx=E('span'); tx.appendChild(E('b',null,k.ad)); tx.appendChild(E('br')); tx.appendChild(E('span',null,k.md.length+' madde · '+k.q.length+' resimli soru')); a.appendChild(tx); return a; }
    function kucuk(x){ return String(x).toLocaleLowerCase('tr'); }
    function ciz(){ g.textContent=''; var f=SK[+sf.value][1], mo=f==='mo', a=kucuk(ara.value.trim()), n=0, gr=adlar.map(function(){ return []; });
      veri().forEach(function(k){ if(!a){ if(mo){ if(MO.indexOf(' '+k.id+' ')<0&&k.s.indexOf('magaza')<0) return; } else if(f&&k.s.indexOf('hepsi')<0&&k.s.indexOf(f)<0) return; } if(a&&kucuk(k.ad+' '+k.oz).indexOf(a)<0) return; var i=katBul(k.id); if(sk.value!==''&&+sk.value!==i) return; gr[i].push(k); n++; });
      gr.forEach(function(L,i){ if(!L.length) return; var d=document.createElement('details'); d.style.marginBottom='8px'; d.open=!!a||sk.value!=='';
        var bas=E('summary','ana-oge',adlar[i]+' ('+L.length+')'); bas.style.cssText='cursor:pointer;font-weight:700;display:list-item'; d.appendChild(bas);
        var iz=E('div','ana-izgara'); iz.style.marginTop='8px'; L.forEach(function(k){ iz.appendChild(satirKart(k)); }); d.appendChild(iz); g.appendChild(d); });
      sayi.textContent=n?n+(window.ToolboxVeri&&window.ToolboxVeri.konular.length>n?' / '+window.ToolboxVeri.konular.length:'')+' konu'+(a||sk.value!==''?'':' · başlığa dokun, açılsın'):'Bu aramaya uyan konu yok.'; }
    sf.addEventListener('change',ciz); sk.addEventListener('change',ciz); ara.addEventListener('input',ciz); ciz();
    ana.appendChild(E('p','not','Metinler kısa özetlerdir; firmaya özel durum için eğitimi veren uzman kontrol eder. Hiçbir şey kaydedilmez.'));
  }

  /* ---------- vinç el işaretleri (Sağlık ve Güvenlik İşaretleri Yönetmeliği, Ek-9) ----------
     İşaretçi karşıdan görünür: onun SAĞ kolu resmin SOLUNDADIR. */
  function figur(tur,boy){
    var K='#1f2d3d', T='#e8710a', O='#1565c0';
    function cz(d,r,w){ return '<path d="'+d+'" fill="none" stroke="'+r+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function uc(x,y,a){ var r=a*Math.PI/180; function n(u,v){ return (x+u*Math.cos(r)-v*Math.sin(r)).toFixed(1)+' '+(y+u*Math.sin(r)+v*Math.cos(r)).toFixed(1); }
      return '<path d="M'+n(6,0)+'L'+n(-4,-6)+'L'+n(-4,6)+'Z" fill="'+O+'"/>'; }
    function el(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="#f2c29b" stroke="'+K+'" stroke-width="1.5"/>'; }
    function kol(n){ var son=n[n.length-1]; return cz('M'+n.map(function(p){ return p[0]+' '+p[1]; }).join('L'),K,6)+el(son[0],son[1]); }
    var yan=tur==='ileri'||tur==='geri';
    var h=cz(yan?'M58 88L54 132M58 88L66 132':'M60 86L47 132M60 86L73 132',K,7);
    h+=yan?'<path d="M50 38h15l2 50H49z" fill="'+T+'"/>':'<path d="M46 38h28l-3 50H49z" fill="'+T+'"/>';
    h+='<circle cx="'+(yan?58:60)+'" cy="25" r="10" fill="#f2c29b" stroke="'+K+'" stroke-width="1.5"/>';
    var bx=yan?58:60; h+='<path d="M'+(bx-12)+' 21a12 11 0 0 1 24 0z" fill="#f4c20d" stroke="'+K+'" stroke-width="1.5"/>';
    if(yan) h+='<circle cx="63" cy="26" r="1.6" fill="'+K+'"/>';
    var R=[46,44], L=[74,44], sagAsagi=kol([R,[39,65],[38,86]]), solAsagi=kol([L,[81,65],[82,86]]), yuk=kol([R,[37,27],[36,8]]);
    if(tur==='baslat') h+=kol([R,[29,44],[11,44]])+kol([L,[91,44],[109,44]]);
    else if(tur==='dur') h+=yuk+solAsagi;
    else if(tur==='tamam') h+=kol([R,[33,62],[56,57]])+kol([L,[87,62],[64,57]]);
    else if(tur==='kaldir') h+=yuk+solAsagi+cz('M23 4C10 12 14 28 28 25',O,3)+uc(28,25,-12);
    else if(tur==='indir') h+=kol([R,[34,66],[28,88]])+solAsagi+cz('M13 86C6 100 18 110 32 104',O,3)+uc(32,104,-22);
    else if(tur==='dusey') h+=kol([R,[34,52],[54,45]])+kol([L,[86,74],[66,82]])+cz('M60 53V73',O,3)+uc(60,51,-90)+uc(60,75,90);
    else if(tur==='yatay') h+=kol([R,[30,64],[35,54]])+kol([L,[90,64],[85,54]])+cz('M46 58H74',O,3)+uc(44,58,180)+uc(76,58,0);
    else if(tur==='sag') h+=kol([R,[29,44],[13,44]])+solAsagi+cz('M34 60H12',O,4)+uc(11,60,180);
    else if(tur==='sol') h+=sagAsagi+kol([L,[91,44],[107,44]])+cz('M86 60H108',O,4)+uc(109,60,0);
    else if(tur==='acil') h+=yuk+kol([L,[83,27],[84,8]]);
    else if(tur==='ileri') h+=kol([[57,44],[60,66],[90,62]])+cz('M94 48C90 34 80 32 72 36',O,3.5)+uc(71,37,150);
    else if(tur==='geri') h+=kol([[57,44],[60,66],[86,66]])+cz('M80 52C92 44 102 46 108 56',O,3.5)+uc(109,58,58);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 138" width="'+boy+'" height="'+Math.round(boy*1.15)+'">'+h+'</svg>';
  }
  var ISARET={vincisareti:[
    ['baslat','BAŞLAT','Hazır ol: iki kol yana yatay, avuçlar öne.'],
    ['dur','DUR','Sağ kol yukarıda, avuç içi öne.'],
    ['tamam','TAMAM (işlem bitti)','İki el göğüs hizasında birleşik.'],
    ['kaldir','KALDIR','Sağ kol yukarıda, avuç öne; yavaşça daire çizer.'],
    ['indir','İNDİR','Sağ kol aşağıda, avuç içe; yavaşça daire çizer.'],
    ['dusey','DÜŞEY MESAFE','Eller alt alta; aradaki açıklık kalan mesafeyi gösterir.'],
    ['ileri','İLERİ (yandan görünüş)','Avuçlar yukarı; iki ön kol yavaşça gövdeye doğru gelir.'],
    ['geri','GERİ (yandan görünüş)','Avuçlar aşağı; iki ön kol yavaşça gövdeden uzaklaşır.'],
    ['sag','SAĞA (işaretçinin sağı)','Sağ kol yatay, avuç aşağı; sağa küçük hareketler.'],
    ['sol','SOLA (işaretçinin solu)','Sol kol yatay, avuç aşağı; sola küçük hareketler.'],
    ['yatay','YATAY MESAFE','Eller yan yana açık; aradaki açıklık mesafeyi gösterir.'],
    ['acil','ACİL DUR','İki kol yukarıda, avuçlar öne. Herkes verebilir.']
  ]};
  var ISARETNOT='İşaretçi size dönüktür; “sağ” ve “sol” onun sağı ve solu. Hareketin hızlı yapılması HIZLI, yavaş yapılması YAVAŞ demektir.';

  /* ---------- telefon gösterimi ---------- */
  function slaytlar(k){
    var S=[{t:'kapak'}];
    k.md.forEach(function(m,i){ S.push({t:'madde',n:i+1,ik:m[0],x:m[1]}); });
    (ISARET[k.id]||[]).forEach(function(x,i,L){ S.push({t:'isaret',n:i+1,say:L.length,x:x}); });
    S.push({t:'dy'});
    k.q.forEach(function(q,i){ S.push({t:'soru',n:i+1,q:q,qi:i}); });
    S.push({t:'son'});
    return S;
  }
  function kart(UI,k,s,durum){
    var E=UI.E, c=E('div','ana-oge'); c.style.display='block'; c.style.textAlign='center'; c.style.minHeight='340px';
    function buyuk(i){ var d=E('div'); d.innerHTML=ik(i,150); d.style.margin='6px auto'; return d; }
    if(s.t==='kapak'){ c.appendChild(buyuk(k.i)); var b=E('b',null,k.ad); b.style.fontSize='1.4em'; c.appendChild(b); c.appendChild(E('p',null,k.oz)); }
    else if(s.t==='madde'){ c.appendChild(E('span','not','Madde '+s.n+' / '+k.md.length)); c.appendChild(buyuk(s.ik)); var p=E('p',null,s.x); p.style.fontSize='1.25em'; p.style.lineHeight='1.4'; c.appendChild(p); }
    else if(s.t==='isaret'){ c.appendChild(E('span','not','El işareti '+s.n+' / '+s.say)); var fg=E('div'); fg.innerHTML=figur(s.x[0],180); fg.style.margin='6px auto'; c.appendChild(fg); var ia=E('b',null,s.x[1]); ia.style.cssText='display:block;font-size:1.35em'; c.appendChild(ia); c.appendChild(E('p',null,s.x[2])); c.appendChild(E('p','not',ISARETNOT)); }
    else if(s.t==='dy'){ var h=E('b',null,'Doğru mu, yanlış mı?'); c.appendChild(h); var g=E('div'); g.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px';
      k.dy.forEach(function(x){ var d=E('div'); d.style.cssText='border:3px solid '+(x[0]?G:R)+';border-radius:10px;padding:8px;position:relative'; d.innerHTML=ik(x[1],60); var bd=E('span'); bd.innerHTML=ik(x[0]?'onay':'hata',24); bd.style.cssText='position:absolute;top:4px;right:4px'; d.appendChild(bd); var t=E('div',null,x[2]); t.style.fontSize='.92em'; d.appendChild(t); g.appendChild(d); }); c.appendChild(g); }
    else if(s.t==='soru'){ c.appendChild(E('span','not','Soru '+s.n+' / '+k.q.length)); if(s.q.i){ var im=E('div'); im.innerHTML=ik(s.q.i,110); c.appendChild(im); } var q=E('p',null,s.q.s); q.style.cssText='font-weight:700;font-size:1.15em'; c.appendChild(q);
      var gr=E('div'); gr.style.cssText='display:grid;gap:8px;margin-top:8px'; var gorsel=s.q.o.some(function(o){ return o[1]; }); if(gorsel) gr.style.gridTemplateColumns='repeat('+s.q.o.length+',1fr)';
      var fb=E('p','not',''); var cevap=durum.cevap;
      s.q.o.forEach(function(o,oi){ var bt=E('button','dugme'); bt.type='button'; bt.style.cssText='display:block;width:100%;text-align:center;padding:8px'; if(o[1]){ var d=E('div'); d.innerHTML=ik(o[1],64); bt.appendChild(d); } bt.appendChild(E('span',null,(o[1]?'':HARF[oi]+') ')+o[0]));
        function boya(){ if(cevap[s.qi]==null) return; if(oi===s.q.d) bt.style.cssText+=';border:3px solid '+G+';background:#e6f4ec'; else if(cevap[s.qi]===oi) bt.style.cssText+=';border:3px solid '+R+';background:#fbeaea'; }
        bt.addEventListener('click',function(){ if(cevap[s.qi]!=null) return; cevap[s.qi]=oi; Array.prototype.forEach.call(gr.children,function(x,xi){ if(xi===s.q.d) x.style.cssText+=';border:3px solid '+G+';background:#e6f4ec'; else if(xi===oi) x.style.cssText+=';border:3px solid '+R+';background:#fbeaea'; }); fb.textContent=oi===s.q.d?'Doğru.':'Yanlış. Doğru cevap işaretli.'; });
        gr.appendChild(bt); boya(); });
      c.appendChild(gr); c.appendChild(fb); if(cevap[s.qi]!=null) fb.textContent=cevap[s.qi]===s.q.d?'Doğru.':'Yanlış. Doğru cevap işaretli.'; }
    else if(s.t==='son'){ var d=0; k.q.forEach(function(q,i){ if(durum.cevap[i]===q.d) d++; }); c.appendChild(buyuk('onay')); var b2=E('b',null,'Konu bitti'); b2.style.fontSize='1.3em'; c.appendChild(b2); c.appendChild(E('p',null,'Sorulardan doğru: '+d+' / '+k.q.length)); var a=E('a','dugme ana','Katılım formu hazırla'); a.href='#katilim'; c.appendChild(a); }
    return c;
  }

  function yazdir(k,cevapli){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+'</title><style>@page{size:A4;margin:12mm}body{font-family:Arial,sans-serif;font-size:14px;color:#111}section{page-break-after:always}h1{font-size:26px;color:#0b4f8a;margin:0}.ust{display:flex;align-items:center;gap:16px;border-bottom:3px solid #0b4f8a;padding-bottom:8px;margin-bottom:10px}.oz{font-size:16px;margin:6px 0 12px}.md{display:flex;align-items:center;gap:12px;margin:8px 0;font-size:16px}.md svg{flex:0 0 52px}.dy{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.dy div{border:3px solid;border-radius:8px;padding:6px;text-align:center;font-size:12px;position:relative}.dy .d{border-color:#1e8a4c}.dy .y{border-color:#d0342c}.dy .b{position:absolute;top:2px;right:2px}.imza{margin-top:14px;font-size:12px;color:#444}.so{margin:12px 0;page-break-inside:avoid}.so b{font-size:15px}.sec{display:flex;gap:10px;margin-top:6px}.sec div{flex:1;border:1px solid #888;border-radius:8px;padding:6px;text-align:center;font-size:13px}.sec div.dg{border:3px solid #1e8a4c;background:#e6f4ec}.cv{font-size:12px;color:#444;margin-top:8px}</style>';
    h+='<section><div class="ust">'+ik(k.i,90)+'<div><h1>'+esc(k.ad)+'</h1><div>Tarih: ____/____/______ &nbsp; Yer: ______________ &nbsp; Anlatan: ______________</div></div></div><p class="oz"><b>'+esc(k.oz)+'</b></p>';
    k.md.forEach(function(m){ h+='<div class="md">'+ik(m[0],52)+'<span>'+esc(m[1])+'</span></div>'; });
    h+='<div class="dy">'+k.dy.map(function(x){ return '<div class="'+(x[0]?'d':'y')+'"><span class="b">'+ik(x[0]?'onay':'hata',22)+'</span>'+ik(x[1],52)+'<br>'+esc(x[2])+'</div>'; }).join('')+'</div>';
    h+='<p class="imza">Katılanların adı soyadı ve imzası için “Toolbox eğitim katılım tutanağı” kullanılır.</p></section>';
    if(ISARET[k.id]) h+='<section><h1>'+esc(k.ad)+' — İşaretler</h1><p>'+esc(ISARETNOT)+'</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+ISARET[k.id].map(function(x){ return '<div style="border:1px solid #888;border-radius:8px;padding:4px;text-align:center;font-size:12px">'+figur(x[0],120)+'<br><b>'+esc(x[1])+'</b><br>'+esc(x[2])+'</div>'; }).join('')+'</div></section>';
    h+='<section><div class="ust">'+ik('soru',60)+'<div><h1>'+esc(k.ad)+' — Sorular</h1><div>Ad Soyad: ________________________ &nbsp; Tarih: ____/____/______</div></div></div>';
    k.q.forEach(function(q,i){ h+='<div class="so"><b>'+(i+1)+'. '+esc(q.s)+'</b>'+(q.i?'<div>'+ik(q.i,70)+'</div>':'')+'<div class="sec">'+q.o.map(function(o,oi){ return '<div'+(cevapli&&oi===q.d?' class="dg"':'')+'>'+(o[1]?ik(o[1],56)+'<br>':'')+HARF[oi]+') '+esc(o[0])+'</div>'; }).join('')+'</div></div>'; });
    if(cevapli) h+='<p class="cv">Doğru cevaplar: '+k.q.map(function(q,i){ return (i+1)+'-'+HARF[q.d]; }).join(' &nbsp; ')+'</p>';
    h+='</section>';
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },500);
  }

  function konu(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), k=bul(id);
    if(!k){ liste(UI); return; }
    UI.sayfa(k.ad,'',[['Toolbox konuları','#toolbox']]);
    var S=slaytlar(k), no=0, durum={cevap:[]}, kap=E('div'); ana.appendChild(kap);
    var say=E('p','not',''), bar=E('div','satir'), geri=E('button','dugme','‹ Önceki'), ileri=E('button','dugme ana','Sonraki ›'); geri.type=ileri.type='button';
    bar.appendChild(geri); bar.appendChild(ileri);
    function goster(){ kap.textContent=''; kap.appendChild(kart(UI,k,S[no],durum)); say.textContent=(no+1)+' / '+S.length; geri.disabled=no===0; ileri.disabled=no===S.length-1; }
    geri.addEventListener('click',function(){ if(no>0){ no--; goster(); } });
    ileri.addEventListener('click',function(){ if(no<S.length-1){ no++; goster(); } });
    var x0=null; kap.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
    kap.addEventListener('touchend',function(e){ if(x0==null) return; var dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)<60) return; if(dx<0&&no<S.length-1){ no++; goster(); } else if(dx>0&&no>0){ no--; goster(); } },{passive:true});
    ana.appendChild(say); ana.appendChild(bar); goster();
    var b2=E('div','satir'); b2.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:8px'; ana.appendChild(b2);
    var lc=E('label'); var cc=document.createElement('input'); cc.type='checkbox'; cc.checked=true; lc.appendChild(cc); lc.appendChild(document.createTextNode(' Yazdırmada doğru cevaplar işaretli olsun')); ana.appendChild(lc);
    var pr=E('button','dugme','A4 yazdır (konu + resimli sorular)'); pr.type='button'; pr.addEventListener('click',function(){ yazdir(k,cc.checked); });
    var kt=E('a','dugme','Katılım formu hazırla'); kt.href='#katilim'; b2.appendChild(pr); b2.appendChild(kt);
  }
  return {liste:liste,konu:konu,ik:ik,IK:IK,figur:figur,ISARET:ISARET};
})();
