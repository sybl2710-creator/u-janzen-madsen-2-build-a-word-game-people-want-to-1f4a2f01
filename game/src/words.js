export const COMMON_WORDS = [
    "ACT", "ADD", "AGE", "AGO", "AID", "AIM", "AIR", "ALL", "AND", "ANY", "APE", "APT", "ARC", "ARM", "ART", "ASH", "ASK", "ATE", "AWE", "AXE",
    "BAD", "BAG", "BAN", "BAR", "BAT", "BAY", "BED", "BEE", "BEG", "BET", "BID", "BIG", "BIN", "BIT", "BOB", "BOG", "BOW", "BOX", "BOY", "BUD", "BUG", "BUM", "BUN", "BUS", "BUT", "BUY", "BYE",
    "CAB", "CAD", "CAM", "CAN", "CAP", "CAR", "CAT", "CAW", "COP", "COT", "COW", "CRY", "CUP", "CUT", "DAD", "DAM", "DAY", "DEN", "DEW", "DID", "DIE", "DIG", "DIN", "DIP", "DOC", "DOG", "DOT", "DRY", "DUB", "DUD", "DUE", "DUG", "DUM", "DYE",
    "EAR", "EAT", "EGG", "EGO", "ELK", "ELM", "END", "ERA", "EVE", "EYE", "FAN", "FAT", "FAX", "FED", "FEE", "FEN", "FEW", "FIG", "FIN", "FIT", "FIX", "FLU", "FLY", "FOG", "FOR", "FOX", "FRY", "FUM", "FUN", "FUR",
    "GAD", "GAG", "GAL", "GAM", "GAP", "GAS", "GAY", "GED", "GEL", "GEM", "GET", "GIG", "GIN", "GNU", "GOD", "GUM", "GUN", "GUT", "GUY", "GYM",
    "HAD", "HAG", "HAM", "HAN", "HAP", "HAS", "HAT", "HAY", "HEH", "HEN", "HER", "HEW", "HEX", "HID", "HIM", "HIP", "HIS", "HIT", "HOB", "HOD", "HOG", "HOP", "HOT", "HOW", "HUB", "HUE", "HUG", "HUM", "HUT",
    "ICE", "ICY", "ILL", "IMP", "INK", "INN", "ION", "IRE", "IRK", "IVY", "JAB", "JAG", "JAM", "JAR", "JAW", "JAY", "JET", "JIG", "JOB", "JOG", "JOT", "JOY", "JUG", "JUN", "JUT",
    "KEG", "KEN", "KEY", "KID", "KIN", "KIP", "KIT", "LAB", "LAC", "LAD", "LAG", "LAM", "LAP", "LAW", "LAY", "LEA", "LED", "LEE", "LEG", "LES", "LET", "LID", "LIE", "LIP", "LIT", "LOB", "LOG", "LOP", "LOT", "LOUD", "LOW", "LUG", "LUX", "LYE",
    "MAC", "MAD", "MAG", "MAN", "MAP", "MAR", "MAT", "MAW", "MAX", "MAY", "MED", "MEN", "MET", "MEW", "MID", "MIL", "MIX", "MOB", "MOM", "MOO", "MOP", "MOW", "MUD", "MUG", "MUM",
    "NAB", "NAG", "NAP", "NAY", "NET", "NEW", "NIB", "NIL", "NIP", "NIT", "NIX", "NOD", "NON", "NOR", "NOT", "NOW", "NUN", "NUT",
    "OAK", "OAR", "OAT", "ODD", "ODE", "OFF", "OFT", "OHM", "OIL", "OLD", "ONE", "OPT", "ORB", "ORE", "OUR", "OUT", "OWE", "OWL", "OWN",
    "PAD", "PAL", "PAN", "PAP", "PAR", "PAT", "PAW", "PAY", "PEA", "PEG", "PEN", "PEP", "PER", "PET", "PEW", "PIE", "PIG", "PIN", "PIP", "PIT", "PLY", "POD", "POP", "POT", "POW", "PRO", "PRY", "PUD", "PUP", "PUT",
    "QUB", "QUE", "QUIP", "QUI", "RAB", "RAD", "RAG", "RAM", "RAN", "RAP", "RAT", "RAW", "RAY", "RED", "REF", "REP", "RES", "REV", "REX", "RIB", "RID", "RIG", "RIM", "RIP", "ROB", "ROD", "ROE", "ROT", "ROW", "RUB", "RUE", "RUG", "RUM", "RUN", "RUT",
    "SAD", "SAG", "SAL", "SAP", "SAT", "SAW", "SAX", "SAY", "SEA", "SEE", "SEG", "SEN", "SET", "SEW", "SEX", "SHA", "SHE", "SHY", "SIC", "SIM", "SIN", "SIP", "SIR", "SIS", "SIT", "SIX", "SKI", "SKY", "SLY", "SOB", "SOD", "SOL", "SON", "SOP", "SOT", "SOW", "SOY", "SPA", "SPY", "SUB", "SUE", "SUM", "SUN", "SUP", "SYN",
    "TAB", "TAD", "TAG", "TAN", "TAP", "TAR", "TAT", "TAW", "TAX", "TEA", "TED", "TEE", "TEN", "THE", "THO", "TIE", "TIL", "TIN", "TIP", "TIT", "TOD", "TOE", "TOG", "TOM", "TON", "TOO", "TOP", "TOT", "TOW", "TOY", "TRY", "TUB", "TUG", "TUN", "TUT", "TUX", "TWO",
    "UDO", "UGH", "UMP", "UNI", "URN", "USE", "UTE", "VAC", "VAN", "VAT", "VET", "VIA", "VIE", "VIM", "VIP", "VOV", "VOW", "WAB", "WAD", "WAG", "WAN", "WAR", "WAS", "WAX", "WAY", "WEB", "WED", "WEE", "WET", "WHO", "WHY", "WIG", "WIN", "WIT", "WOE", "WOG", "WOK", "WON", "WOO", "WOW", "WRY",
    "YAG", "YAK", "YAM", "YAP", "YAW", "YAY", "YEAH", "YEA", "YEN", "YEP", "YES", "YET", "YEW", "YIN", "YIP", "YOB", "YOD", "YOU", "YOW", "YUM",
    "ZAG", "ZAP", "ZAX", "ZEA", "ZED", "ZEE", "ZEN", "ZIG", "ZIP", "ZIT", "ZOO"
];

const WORD_SET = new Set(COMMON_WORDS.map(w => w.toUpperCase()));

export function isWord(str) {
    if (!str || str.length !== 3) return false;
    return WORD_SET.has(str.toUpperCase());
}

const COMMON_LETTERS = "ETAOINSHRDLCUMWFGYPBVKJXQZ";
const WEIGHTED_POOL = "EEEEEEAAAAAAAAIIIIIIOOOOOOUUUUUTTTTTNNNNNSSSSSRRRRRHHHHHDDDDDLLLLCCMMWWFFGGYYPPBBVKJXQZ";

export function getRandomLetter(rng) {
    const idx = Math.floor(rng() * WEIGHTED_POOL.length);
    return WEIGHTED_POOL[idx];
}
