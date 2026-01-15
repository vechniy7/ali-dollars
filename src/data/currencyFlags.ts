// Mapping of currency codes to country codes (ISO 3166-1 alpha-2)
export const currencyToCountry: { [key: string]: string } = {
  AED: "ae", ARS: "ar", AUD: "au", BGN: "bg", BRL: "br",
  BSD: "bs", CAD: "ca", CHF: "ch", CLP: "cl", CNY: "cn",
  COP: "co", CZK: "cz", DKK: "dk", DOP: "do", EGP: "eg",
  EUR: "us", FJD: "fj", GBP: "gb", GTQ: "gt", HKD: "hk",
  HRK: "hr", HUF: "hu", IDR: "id", ILS: "il", INR: "in",
  ISK: "is", JPY: "jp", KRW: "kr", KZT: "kz", MXN: "mx",
  MYR: "my", NOK: "no", NZD: "nz", PAB: "pa", PEN: "pe",
  PHP: "ph", PKR: "pk", PLN: "pl", PYG: "py", RON: "ro",
  RUB: "ru", SAR: "sa", SEK: "se", SGD: "sg", THB: "th",
  TRY: "tr", TWD: "tw", UAH: "ua", USD: "us", UYU: "uy",
  ZAR: "za", AFN: "af", ALL: "al", AMD: "am", ANG: "cw",
  AOA: "ao", AWG: "aw", AZN: "az", BAM: "ba", BBD: "bb",
  BDT: "bd", BHD: "bh", BIF: "bi", BMD: "bm", BND: "bn",
  BOB: "bo", BTC: "btc", BTN: "bt", BWP: "bw", BYN: "by",
  BZD: "bz", CDF: "cd", CLF: "cl", CRC: "cr", CUC: "cu",
  CUP: "cu", CVE: "cv", DJF: "dj", DZD: "dz", ERN: "er",
  ETB: "et", FKP: "fk", GEL: "ge", GGP: "gg", GHS: "gh",
  GIP: "gi", GMD: "gm", GNF: "gn", GYD: "gy", HNL: "hn",
  HTG: "ht", IMP: "im", IQD: "iq", IRR: "ir", JEP: "je",
  JMD: "jm", JOD: "jo", KES: "ke", KGS: "kg", KHR: "kh",
  KMF: "km", KPW: "kp", KWD: "kw", KYD: "ky", LAK: "la",
  LBP: "lb", LKR: "lk", LRD: "lr", LSL: "ls", LYD: "ly",
  MAD: "ma", MDL: "md", MGA: "mg", MKD: "mk", MMK: "mm",
  MNT: "mn", MOP: "mo", MRU: "mr", MUR: "mu", MVR: "mv",
  MWK: "mw", MZN: "mz", NAD: "na", NGN: "ng", NIO: "ni",
  NPR: "np", OMR: "om", PGK: "pg", QAR: "qa", RSD: "rs",
  RWF: "rw", SBD: "sb", SCR: "sc", SDG: "sd", SHP: "sh",
  SLE: "sl", SLL: "sl", SOS: "so", SRD: "sr", SSP: "ss",
  STN: "st", SYP: "sy", SZL: "sz", TJS: "tj", TMT: "tm",
  TND: "tn", TOP: "to", TTD: "tt", TZS: "tz", UGX: "ug",
  UZS: "uz", VES: "ve", VND: "vn", VUV: "vu", WST: "ws",
  XAF: "cm", XCD: "ag", XDR: "un", XOF: "sn", XPF: "pf",
  YER: "ye", ZMW: "zm", ZWL: "zw"
};

export const getCurrencyFlag = (currencyCode: string): string => {
  const countryCode = currencyToCountry[currencyCode];
  if (!countryCode) return "🏳️";
  
  // Special cases
  if (currencyCode === "BTC") return "₿";
  if (countryCode === "eu") return "🇪🇺";
  if (countryCode === "un") return "🇺🇳";
  if (countryCode === "btc") return "₿";
  
  // Convert country code to flag emoji
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

export const getCurrencyFlagUrl = (currencyCode: string, size: number = 32): string => {
  const countryCode = currencyToCountry[currencyCode];
  if (!countryCode || countryCode === "btc") return "";
  return `https://flagsapi.com/${countryCode.toUpperCase()}/flat/${size}.png`;
};
