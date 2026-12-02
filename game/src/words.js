const COMMON_WORDS = [
  'ACE','ACT','ADD','ADO','AGE','AGO','AID','AIM','AIR','ALL',
  'AMP','AND','ANT','ANY','APE','APT','ARC','ARE','ARK','ARM',
  'ART','ASH','ASK','ASP','ASS','ATE','AWE','AXE','BAD','BAG',
  'BAN','BAR','BAT','BAY','BED','BEE','BEG','BIT','BOY','BUD',
  'BUG','BUM','BUN','BUS','BUY','BYE','CAB','CAD','CAN','CAP',
  'CAR','CAT','CAW','COW','CUB','CUP','CUT','DAD','DAM','DAY',
  'DEN','DEW','DID','DIG','DIM','DIN','DIP','DOG','DON','DOT',
  'DRY','DUB','DUD','DUE','DUG','DYE','EAR','EAT','EBB','EGG',
  'EGO','ELF','ELK','ELM','EMU','END','ERA','ERR','EVE','EYE',
  'FAN','FAR','FAT','FAX','FED','FEE','FEN','FEW','FIG','FIN',
  'FIT','FIX','FLU','FLY','FOG','FOR','FOX','FRY','FUN','FUR',
  'GAD','GAG','GAL','GAM','GAP','GAS','GAY','GED','GET','GIG',
  'GIN','GNU','GOB','GOD','GOT','GUM','GUN','GUT','GUY','GYM',
  'HAD','HAG','HAM','HAN','HAP','HAS','HAT','HAY','HEH','HEN',
  'HER','HEY','HID','HIE','HIM','HIP','HIS','HIT','HOB','HOD',
  'HOG','HOP','HOT','HOW','HUB','HUE','HUG','HUM','HUT','ICE',
  'ICY','IDE','ILL','IMP','INK','INN','ION','IRE','IRK','ISM',
  'ITS','IVY','JAB','JAG','JAM','JAR','JAW','JAY','JET','JIG',
  'JOB','JOG','JOT','JOY','JUG','JUT','KEG','KEN','KEY','KID',
  'KIN','KIP','KIT','LAB','LAD','LAG','LAM','LAP','LAW','LAX',
  'LAY','LEA','LED','LEE','LEG','LES','LET','LID','LIE','LIP',
  'LIT','LOB','LOG','LOP','LOT','LOW','LUG','LUX','LYE','MAC',
  'MAD','MAG','MAN','MAP','MAR','MAT','MAW','MAX','MAY','MEL',
  'MEN','MET','MID','MIL','MIX','MOB','MOG','MOM','MOO','MOP',
  'MOW','MUD','MUG','MUM','NAB','NAG','NAP','NAW','NAY','NET',
  'NEW','NIL','NIP','NIT','NIX','NOD','NOG','NOR','NOT','NOW',
  'NUN','NUT','OAK','OAR','OAT','ODD','ODE','OFF','OFT','OHM',
  'OIL','OLD','ONE','OPT','ORB','ORE','OUR','OUT','OWE','OWL',
  'OWN','PAD','PAL','PAN','PAP','PAR','PAT','PAW','PAY','PEA',
  'PEG','PEN','PEP','PER','PET','PEW','PHI','PIE','PIG','PIN',
  'PIP','PIT','PLY','POD','POI','POP','POT','POW','PRO','PRY',
  'PUB','PUD','PUG','PUN','PUP','PUR','PUS','PUT','PYX','QUA',
  'RAD','RAG','RAM','RAN','RAP','RAT','RAW','RAY','RED','REF',
  'REP','REV','RIB','RID','RIG','RIM','RIP','ROB','ROD','ROE',
  'ROT','ROW','RUB','RUG','RUM','RUN','RUT','RYE','SAD','SAG',
  'SAL','SAP','SAT','SAW','SAX','SAY','SEA','SEE','SEG','SEN',
  'SET','SEW','SEX','SHA','SHE','SHY','SIB','SIC','SIM','SIN',
  'SIP','SIR','SIS','SIT','SIX','SKI','SKY','SLY','SOB','SOD',
  'SOL','SON','SOP','SOT','SOW','SOY','SPA','SPY','SUB','SUE',
  'SUM','SUN','SUP','SUQ','SYN','TAB','TAD','TAG','TAN','TAP',
  'TAR','TAT','TAX','TEA','TED','TEE','TEN','THE','THY','TIC',
  'TIE','TIM','TIN','TIP','TIT','TOD','TOE','TOG','TOM','TON',
  'TOO','TOP','TOR','TOT','TOW','TOY','TRY','TUB','TUG','TUN',
  'TUP','TUT','TUX','TWO','UDO','UGH','UMP','UNI','UNS','URN',
  'USE','UTE','UTS','VAC','VAN','VAT','VET','VIA','VIE','VIM',
  'VIN','VIP','VOV','VOW','WAB','WAD','WAG','WAN','WAR','WAS',
  'WAX','WAY','WEB','WED','WEE','WET','WHO','WHY','WIG','WIN',
  'WIT','WOE','WOG','WOK','WON','WOO','WOW','WRI','WRY','WUD',
  'YAK','YAM','YAP','YAW','YEA','YEN','YES','YET','YIN','YIP',
  'YOB','YOD','YOU','YOW','YUK','YUM','ZAG','ZAP','ZEA','ZED',
  'ZEE','ZEN','ZIG','ZIP','ZIT','ZOO'
];

const wordSet = new Set(COMMON_WORDS);

export function isWord(str) {
  if (!str || typeof str !== 'string') return false;
  return wordSet.has(str.toUpperCase().trim());
}

export function getRandomWord(rng) {
  return rng.choice(COMMON_WORDS);
}

export function getRandomLetter(rng) {
  // Weighted towards vowels for better playability
  const vowels = 'AEIOU';
  const consonants = 'BCDFGHJKLMNPQRSTVWXYZ';
  if (rng.next() < 0.35) {
    return vowels[rng.range(0, vowels.length - 1)];
  }
  return consonants[rng.range(0, consonants.length - 1)];
}
