import type { Text } from './en'

const higitOKulang = (more: boolean) => (more ? 'mas mataas' : 'mas mababa')

/** The owner approved this wording, except phrases changed since. The QA record has the details. */
export const fil: Text = {
  title: 'Worth My Time PH: ikumpara ang dalawang trabaho',
  skip: 'Pumunta sa sagot',
  settings: { language: 'Wika', theme: 'Kulay', light: 'Maliwanag', dark: 'Madilim' },
  close: 'Isara',
  newTab: 'magbubukas sa bagong tab',

  intro: {
    question: 'Sulit ba sa oras mo ang bagong trabaho?',
    lead: 'Ikumpara ang dalawang trabaho sa Pilipinas ayon sa perang matitira sa iyo at sa oras na kakainin ng mga ito. Gawa-gawa lang ang mga numero sa ibaba, kaya palitan mo ang mga ito.',
    stays: 'Dito lang sa tab na ito ang mga ilalagay mo. Hindi namin ito nakikita o iniimbak.',
  },

  sides: { a: 'Trabaho ngayon', b: 'Bagong alok' },
  groups: {
    pay: 'Sahod',
    time: 'Oras',
    costs: 'Gastos sa trabaho',
    extras: 'Bonus at benepisyo',
    more: 'Dagdag na sahod at benepisyo',
    moreHint: '14th month, allowance, night pay, paid leave, signing bonus',
  },
  kind: {
    label: 'Uri ng trabaho',
    hints: {
      private: 'Pribado: buwanan at pare-parehong sahod mula sa kompanya.',
      minimum:
        'Minimum wage: kung arawan ang sahod mo, i-multiply ang sahod mo bawat araw sa bilang ng araw ng trabaho bawat buwan, at iyon ang ilagay.',
      daily: 'Arawan: bayad bawat araw, mas mataas sa minimum wage.',
      government:
        'Gobyerno: regular na kawani ng pambansang tanggapan. Maaaring iba ang sahod sa lokal na pamahalaan.',
      freelance:
        'Freelance: mga kliyente ang nagbabayad, at ikaw ang nagbabayad ng sarili mong buwis at kontribusyon.',
    },
    names: {
      private: 'Pribado',
      minimum: 'Minimum wage',
      daily: 'Arawan',
      government: 'Gobyerno',
      freelance: 'Freelance',
    },
    assumes: {
      daily:
        'Arawan: ipinapalagay na bayad ang bawat araw ng trabaho na inilagay mo. Bababa ang sahod kung may holiday o pagliban na hindi bayad.',
      government:
        'Gobyerno: regular na empleyado sa buong taon na may satisfactory na rating. Kasama ang PERA, mid-year at year-end bonus, ₱5,000 cash gift at ₱5,000 productivity incentive.',
      freelance:
        'Freelance: galing sa sariling hanapbuhay ang lahat ng kita, nasa 8% na buwis, at ikaw ang nagbabayad ng buong SSS, PhilHealth at Pag-IBIG.',
    },
  },
  mode: {
    label: 'Saan ka nagtatrabaho',
    names: { remote: 'Remote', hybrid: 'Hybrid', onsite: 'Onsite' },
    everyDay: 'Bawat araw ng trabaho',
  },
  fields: {
    salary: { label: 'Basic pay bawat buwan' },
    rate: { label: 'Sahod bawat araw', hint: 'Basic pay para sa isang araw ng trabaho.' },
    income: { label: 'Kita bawat buwan', hint: 'Bayad ng mga kliyente, bago ang buwis.' },
    days: { label: 'Araw ng trabaho bawat buwan' },
    onsiteDays: { label: 'Araw na onsite bawat buwan' },
    hours: {
      label: 'Oras bawat araw ng trabaho',
      hint: 'Isama ang break na hindi bayad kung hindi ka makaalis.',
    },
    minutes: { label: 'Oras ng biyahe', hint: 'Papunta at pauwi, sa araw na onsite.' },
    fare: { label: 'Pamasahe o gasolina', hint: 'Papunta at pauwi, sa araw na onsite.' },
    meals: { label: 'Dagdag na gastos sa pagkain', hint: 'Lampas sa gastos kung kakain sa bahay.' },
    other: {
      label: 'Iba pang gastos bawat buwan',
      hint: 'Internet, kuryente, parking, upa malapit sa trabaho.',
    },
    bonus: {
      label: 'Iba pang bonus bawat taon',
      hint: 'Huwag isama ang 13th month. Idinaragdag na ito.',
    },
    hmo: {
      label: 'Halaga ng HMO bawat taon',
      hint: 'Pribadong health cover. Ilagay kung magkano kung ikaw ang bibili, hindi ang limit nito.',
    },
    extra: {
      label: '14th month at higit pa',
      hint: 'Dagdag na buwan ng basic pay bawat taon. Ilagay ang 1 para sa 14th month.',
    },
    allowance: {
      label: 'Allowance bawat buwan',
      hint: 'Fixed na allowance sa biyahe, pagkain o telepono. May buwis ito.',
    },
    rice: { label: 'Rice allowance bawat buwan', hint: 'Walang buwis hanggang ₱2,500.' },
    night: {
      label: 'Oras sa gabi bawat araw ng trabaho',
      hint: 'Mula 10 pm hanggang 6 am, hindi kasama ang break na hindi bayad. Idinaragdag ang 10% na nasa batas.',
    },
    leave: { label: 'Paid leave bawat taon', hint: 'Araw na walang pasok pero may bayad.' },
    signing: {
      label: 'Signing bonus',
      hint: 'Isang beses lang, kaya hiwalay itong ipinapakita. Itanong kung isasauli ito kapag maaga kang umalis.',
    },
  },
  own: {
    title: 'Sarili mong dagdag',
    hint: 'Magdagdag ng iba pang benepisyo o gastos, gaya ng car plan, libreng pagkain o gym. Nakalista ang mga hindi pera pero hindi idinaragdag sa sahod mo.',
    add: 'Magdagdag ng item',
    full: (most) => `Hanggang ${most} lang ang puwedeng idagdag.`,
    unnamed: (n) => `Dagdag ${n}`,
    name: 'Pangalan',
    type: 'Paano ito bibilangin',
    types: {
      taxed: 'Pera bawat buwan, may buwis',
      taxFree: 'Pera bawat buwan, walang buwis',
      bonus: 'Pera bawat taon, bilang bonus',
      perk: 'Hindi pera, halaga bawat taon',
      cost: 'Gastos bawat buwan',
    },
    remove: 'Alisin',
    removeNamed: (name) => `Alisin ang ${name}`,
    doesNotFit: 'Hindi para sa ganitong trabaho',
  },
  file: {
    save: 'I-save sa file',
    open: 'Magbukas ng file',
    note: 'Para hindi mawala ang mga numero mo, i-save ang mga ito sa file sa sarili mong device. Makikita sa file ang sahod mo, kaya ingatan ito.',
    saved: 'Sine-save na ng browser mo ang file. Tingnan ang mga download mo.',
    opened: 'Nabuksan na ang file. Pinalitan nito ang mga numero mo.',
    undo: 'Ibalik',
    undone: 'Naibalik na ang mga dati mong numero.',
    failed: 'Hindi mabasa ang file na iyon. Pumili ng na-save mula sa app na ito. Walang nabago.',
  },
  units: { days: 'araw', hours: 'oras', minutes: 'min', months: 'buwan' },
  unitsInFull: { days: 'araw', hours: 'oras', minutes: 'minuto', months: 'buwan', money: 'piso' },
  thirteenth: {
    label: '13th month pay',
    needsPay: 'Ilagay muna ang sahod',
    government: (amount) => `${amount} na taunang bonus`,
  },
  none: 'Wala',

  problems: {
    enter: (money, min, max) =>
      `Maglagay ng ${money ? 'halaga' : 'numero'} mula ${min} hanggang ${max}.`,
    useZero: 'Ilagay ang 0 kung wala.',
    commas: 'Tingnan ang mga kuwit, at hanggang dalawang decimal lang.',
    numbersOnly: (min, max) => `Numero lang, mula ${min} hanggang ${max}.`,
    aboveMinimumWage: (max) =>
      `Ilagay ang minimum wage mo sa isang buwan, hanggang ${max}. Kung mas mataas ang sahod mo, piliin ang Pribado.`,
    whole: 'Gumamit ng buong numero.',
    quarter: 'Gumamit ng tig-0.25, gaya ng 7.5.',
    fewerOnsite: (days) =>
      days === 1
        ? 'Kung 1 araw lang ang trabaho, piliin ang Remote o Onsite.'
        : `Mas kaunti dapat sa ${days} araw na onsite, o piliin ang Onsite.`,
    over24: 'Lampas sa 24 oras ang pinagsamang trabaho at biyahe.',
    nightOver: 'Hindi puwedeng lumampas ang oras sa gabi sa oras bawat araw ng trabaho.',
    leaveOver: 'Mas kaunti dapat ang leave kaysa sa mga araw ng trabaho sa isang taon.',
    fix: (problems) => `Ayusin ${problems === 1 ? 'ito' : 'ang mga ito'} para makita ang sagot.`,
  },

  hours: (n) => `${n} oras`,
  workdays: (_, text) => `${text} araw ng trabaho`,
  onsiteDays: (_, text) => `${text} araw na onsite`,

  verdict: {
    bothLose: 'Sa mga numerong ito, mas malaki ang gastos kaysa kita sa parehong trabaho.',
    offerLoses: 'Sa mga numerong ito, mas malaki ang gastos kaysa kita sa bagong alok.',
    currentLoses:
      'Sa mga numerong ito, mas malaki ang gastos kaysa kita sa trabaho mo ngayon. Lamang ka sa bagong alok.',
    same: 'Pareho ang matitira sa iyo bawat buwan at pareho ang kita bawat oras.',
    sameMonth: (hour, more) =>
      `Pareho ang matitira sa iyo bawat buwan, pero ${higitOKulang(more)} nang ${hour} ang kita bawat oras sa bagong alok.`,
    sameHour: (month, more) =>
      `Sa bagong alok, ${more ? 'mas malaki' : 'mas maliit'} nang ${month} ang matitira sa iyo bawat buwan at pareho ang kita bawat oras.`,
    both: (month, monthMore, hour, hourMore) =>
      `Sa bagong alok, ${monthMore ? 'mas malaki' : 'mas maliit'} nang ${month} ang matitira sa iyo bawat buwan${monthMore === hourMore ? ' at' : ', pero'} ${higitOKulang(hourMore)} nang ${hour} ang kita bawat oras.`,
  },
  signs: {
    excited: 'SULIT!',
    happy: 'SULIT',
    calm: 'PAREHO',
    tired: 'NAKAKAPAGOD',
    sad: 'MAS MABABA',
    puzzled: 'TEKA LANG',
  },
  peek: {
    month: 'bawat buwan',
    hour: 'bawat oras',
    check: 'Tingnan ang inilagay mo',
    go: 'Tingnan ang sagot',
  },
  answer: {
    figures: 'Ang dalawang trabaho sa numero',
    label: 'Sagot',
    month: 'Natitira bawat buwan matapos ang gastos',
    hour: 'Kita bawat oras, kasama ang biyahe',
    atALoss: 'Lugi',
    blocks: 'Isang buwan, isang bloke bawat oras',
    travel: 'Biyahe',
    time: (work, travel) =>
      travel ? `${work} ng trabaho at ${travel} ng biyahe` : `${work} ng trabaho`,
    blocksLabel: (days, work, travel, onsite) =>
      travel
        ? `${days} na tig-${work}, may ${travel} ng biyahe sa ${onsite}`
        : `${days} na tig-${work}, walang biyahe`,
    note: 'Hindi kasama sa buwanang halaga ang 13th month at mga bonus. Kasama ang mga ito sa kita bawat oras, matapos ang buwis.',
    leave:
      'Ikinalat sa buong taon ang paid leave, kaya bahagyang mas kaunti ang oras kaysa sa buong buwan.',
    signing: (job, amount) =>
      `${job}: signing bonus na ${amount} bago ang buwis, isang beses lang. Hindi ito kasama sa itaas.`,
    share: 'Magbahagi ng buod',
    print: 'I-print o i-save bilang PDF',
  },

  terms: {
    title: 'Ano ang puwedeng hingin',
    currentLoses:
      'Mas malaki ang gastos kaysa kita sa trabaho mo ngayon, kaya walang kita bawat oras na tutumbasan. Lamang ang anumang alok na may matitira sa iyo.',
    earns: (hour) => `Kumikita ka ng ${hour} bawat oras sa trabaho mo ngayon.`,
    alreadyWithin: 'Natumbasan o nalampasan na ito ng alok, basta nasa loob nito:',
    already: 'Natumbasan o nalampasan na ito ng alok.',
    either: 'Matutumbasan ito ng alok sa alinman sa dalawang ito:',
    one: 'Matutumbasan ito ng alok sa ganito:',
    nothing: (max) => `Walang sahod hanggang ${max} ang tutumbas dito sa ganitong oras at gastos.`,
    per: { salary: 'bawat buwan', rate: 'bawat araw', income: 'bawat buwan' },
    basic: { salary: 'na basic pay', rate: 'na basic pay', income: 'na kita' },
    onSchedule: (basic, atLeast) =>
      `${basic}${atLeast ? ' o higit pa' : ''}, sa iskedyul na inaalok.`,
    sssStep:
      'Lampas nang kaunti ang alok sa isang hakbang ng kontribusyon sa SSS, kaya bahagyang mas kaunti ang natitira kaysa sa mas mababang sahod na ito.',
    allowsForTax: 'Isinama na rito ang buwis, dahil lampas ito sa minimum wage.',
    tryPay: (amount) => `Subukan ang ${amount}`,
    atMost: (days) => `Hanggang ${days}`,
    remote: 'Remote araw-araw',
    eachMonth: (pay) => `bawat buwan, sa inaalok na ${pay}.`,
    everyWorkday: 'Iyon ang lahat ng araw ng trabaho.',
    onsiteNotEnough: (pay) => `Hindi sapat ang pagbabawas lang ng araw na onsite sa ${pay}.`,
    tryOther: 'Subukan ang ibang kondisyon',
    sliderValue: (value, hour) => `${value}, ${hour} bawat oras`,
    chart:
      'Kita bawat oras ayon sa araw na onsite. Tumutumbas o mas mataas sa trabaho mo ngayon ang mga bar na may kulay.',
    chartLabel: (trend, first, last, passing, all, reference) =>
      `${trend === 'falls' ? 'Bumababa' : trend === 'rises' ? 'Tumataas' : 'Hindi nagbabago'} ang kita bawat oras, mula ${first} kung walang araw na onsite hanggang ${last} kung onsite araw-araw. ${passing} sa ${all} na pagpipilian ang tumutumbas o mas mataas sa ${reference}.`,
    current: (hour) => `Trabaho ngayon ${hour}`,
    leaves: (cash, time) => `Sa ganitong kondisyon, ${cash} ang matitira bawat buwan sa ${time}.`,
    loses: 'Mas malaki ang gastos kaysa kita sa buong taon.',
    eachHour: (hour) => `${hour} ang kita bawat oras,`,
    gap: (gap, more) => `${higitOKulang(more)} nang ${gap} kaysa sa trabaho mo ngayon.`,
    noGap: 'pareho sa trabaho mo ngayon.',
    endsExemption: 'Lampas ito sa minimum wage, kaya may buwis na ang buong basic pay.',
    use: 'Gamitin ito sa alok',
    undo: 'Ibalik',
  },

  message: {
    worth:
      'Karapat-dapat ka sa trabahong nakakapamuhay ka nang maayos, hindi lang nakakaraos. Okay lang humingi ng higit pa.',
    open: 'Sumulat ng mensahe',
    title: 'Humingi ng mas magandang kondisyon',
    intro:
      'Baguhin ang kahit ano, saka kopyahin sa email o chat mo. Hindi ito ipinapadala ng app na ito.',
    about: 'Ano ang hihingin',
    abouts: {
      tried: 'Alok: ang sinubukan ko',
      either: 'Alok: sahod o araw na onsite',
      pay: 'Alok: dagdag na sahod',
      days: 'Alok: bawas na onsite',
      allowance: 'Trabaho ngayon: allowance',
    },
    language: 'Wika ng mensahe',
    box: 'Ang mensahe mo',
    tips: 'Punan ang mga nasa [bracket] at tingnan ang bawat numero. Sadyang hindi binabanggit sa mensahe ang sahod mo ngayon. Kapag binago mo ang alok o ang mga slider, bagong mensahe ang isusulat.',
    government:
      'Karaniwang ayon sa salary grade ang sahod sa gobyerno, kaya maaaring mas mahirap itong baguhin.',
    fillIn: 'Punan ang mga nasa [bracket] bago mo ito ipadala.',
    restart: 'Alisin ang mga binago ko',

    greeting: 'Magandang araw po, [pangalan],',
    thanks:
      'Salamat po sa alok para sa posisyong [posisyon]. Interesado po ako, at gusto ko po sanang pag-usapan ang mga kondisyon.',
    amount: {
      salary: (pay) => `basic pay na ${pay} bawat buwan`,
      rate: (pay) => `basic pay na ${pay} bawat araw`,
      income: (pay) => `bayad na ${pay} bawat buwan`,
    },
    remote: 'remote araw-araw',
    onsite: 'onsite araw-araw',
    someDays: (days) => `hanggang ${days} lang bawat buwan at remote sa ibang araw`,
    askPay: (amount, offered) => `Puwede po ba ang ${amount}, sa halip na ${offered}?`,
    askDays: (schedule, amount) =>
      `Puwede po bang ${schedule}? Ayos po sa akin ang inaalok na ${amount}.`,
    askBoth: (amount, schedule) => `Puwede po ba ang ${amount}, at ${schedule}?`,
    askEither: 'Puwede po ba ang isa sa mga ito?',
    payOption: (amount) => `${amount}, sa iskedyul na inaalok`,
    daysOption: (schedule, amount) => `${schedule}, sa inaalok na ${amount}`,
    becauseTravel:
      'Hinihiling ko po ito dahil may gastos at oras ang biyahe sa mga araw na onsite, at gusto ko pong magtagal at maging mahusay sa trabahong ito.',
    becauseTime:
      'Hinihiling ko po ito dahil ikinumpara ko ang sahod sa oras at gastos sa trabaho, at gusto ko pong magtagal at maging mahusay sa trabahong ito.',
    discuss: 'Handa po akong pag-usapan ito para makahanap tayo ng ayos na mabuti sa ating dalawa.',
    closing: 'Salamat po,\n[pangalan mo]',
    allowance: [
      'Gusto ko po sanang pag-usapan muli ang sahod ko ngayon, batay sa mga responsibilidad at naiambag ko sa nakaraang [bilang] buwan.',
      'Dahil sa tungkulin ko at sa mga inaasahan sa [mga partikular na gawain], puwede po ba nating pag-usapan ang regular na allowance bukod sa basic pay ko? Maaari po itong para sa [biyahe, komunikasyon o performance].',
      'Handa po akong pag-usapan ito para makahanap ng ayos na mabuti sa negosyo at sa akin.',
    ],
  },

  breakdown: {
    title: 'Paano namin nakuha ang mga numerong ito',
    entered: 'Mga inilagay',
    month: 'Karaniwang buwan',
    year: 'Buong taon',
    time: 'Oras bawat buwan',
    notUsed: 'Hindi ginamit',
    rows: {
      basic: 'Basic pay o kita',
      nightPay: 'Night pay',
      allowances: 'Mga allowance',
      sss: 'SSS',
      gsis: 'GSIS',
      philHealth: 'PhilHealth',
      pagIbig: 'Pag-IBIG',
      tax: 'Buwis sa kita',
      takeHome: 'Take-home pay',
      fare: 'Pamasahe o gasolina',
      meals: 'Dagdag na pagkain',
      other: 'Iba pang gastos sa trabaho',
      taxFree: 'Perang walang buwis',
      left: 'Natitira matapos ang gastos',
      twelve: '12 karaniwang buwan',
      thirteenth: '13th month pay',
      governmentBonus: 'Mga bonus sa gobyerno',
      bonuses: 'Iba pang bonus',
      bonusTax: 'Dagdag na buwis sa bonus na lampas ₱90,000',
      leftYear: 'Natitira sa buong taon',
      hmo: 'Halaga ng HMO, hindi pera',
      perks: 'Sarili mong dagdag, hindi pera',
      signing: 'Signing bonus, isang beses, bago ang buwis',
      work: 'Trabaho',
      travel: 'Biyahe',
      total: 'Kabuuan',
      hourly: 'Kita bawat oras',
    },
  },
  shortNames: {
    title: 'Ibig sabihin ng mga pinaikling pangalan',
    list: [
      [
        'SSS',
        'Social Security System. Nagbibigay ng pensiyon at bayad kapag may sakit o nanganak.',
      ],
      ['GSIS', 'Government Service Insurance System. Parang SSS para sa mga taga-gobyerno.'],
      [
        'PhilHealth',
        'Philippine Health Insurance Corporation. Sumasagot sa bahagi ng bayad sa ospital.',
      ],
      ['Pag-IBIG', 'Home Development Mutual Fund. Ipon na nagpapautang din para sa bahay.'],
      ['HMO', 'Health maintenance organization. Pribadong health cover mula sa kompanya.'],
      ['PERA', 'Personnel Economic Relief Allowance. ₱2,000 bawat buwan para sa taga-gobyerno.'],
      [
        '13th month',
        'Isa pang buwan ng basic pay bawat taon. Nasa batas ito para sa mga empleyado.',
      ],
      ['min', 'Minuto.'],
    ],
  },

  share: {
    withAmounts: 'Isama ang halaga sa piso',
    copy: 'Kopyahin',
    copied: 'Nakopya na.',
    blocked: 'Hinarang ng browser ang pagkopya. Piliin ang teksto sa itaas at kopyahin ito.',
    aboutTheSame: 'halos pareho',
    change: (percent, more) => `${higitOKulang(more)} nang ${percent}%`,
    paying: (a, b) =>
      `Ikinumpara ko ang trabahong may ${a} na basic pay o kita bawat buwan sa alok na may ${b}.`,
    payChange: (change) =>
      `Ikinumpara ko ang trabaho ko sa isang alok. Basic pay o kita sa alok: ${change}.`,
    keep: (b, a) =>
      `Matapos ang buwis, kontribusyon at gastos, ${b} ang matitira sa akin bawat buwan sa halip na ${a}.`,
    hour: (b, a) => `Kasama ang biyahe, ${b} ang kita bawat oras sa halip na ${a}.`,
    hourChange: (change) =>
      `Kita bawat oras matapos ang buwis, gastos at oras ng biyahe: ${change}.`,
    loses: {
      both: 'Mas malaki ang gastos kaysa kita sa dalawang trabaho.',
      offer: 'Mas malaki ang gastos kaysa kita sa alok.',
      current: 'Mas malaki ang gastos kaysa kita sa trabaho ko.',
    },
    sameTime: 'Halos pareho ang oras na kailangan.',
    time: (_, text, more) =>
      `${more ? 'Mas mahaba' : 'Mas maikli'} ito nang ${text} oras bawat taon.`,
    signature: 'Tinantiya gamit ang Worth My Time PH.',
  },

  reset: {
    action: 'I-reset sa halimbawa',
    title: 'I-reset ang dalawang trabaho?',
    warning:
      'Mapapalitan ng gawa-gawang halimbawa ang lahat ng inilagay mo. Hindi na ito mababawi.',
  },

  how: {
    title: 'Paano ito gumagana',
    sections: [
      [
        'Ang matitira sa iyo',
        'Sahod, bawas ang kontribusyon at buwis, bawas ang gastos sa trabaho. Pantay na ikinalat ang buwis sa buong taon, kaya maaaring iba ang totoong payslip bawat buwan.',
      ],
      [
        'Ang kita bawat oras',
        'Ang natitira sa buong taon, kasama ang mga bonus, hinati sa lahat ng oras ng trabaho at biyahe. Hiwalay ang HMO dahil hindi mo ito magagastos. Hiwalay ang signing bonus dahil isang beses lang ito.',
      ],
      [
        'Ang puwedeng hingin',
        'Ang pinakamababang sahod, o pinakamaraming araw na onsite, na hindi magpapababa sa halaga ng bawat oras mo ngayon. Wala itong sinasabi tungkol sa pag-unlad, kaligtasan, o pakiramdam sa trabaho.',
      ],
    ],
    ratesTitle: 'Mga rate na ginamit',
    links:
      'Magbubukas ang mga link na ito ng opisyal na dokumento sa bagong tab, kaya mananatili rito ang mga inilagay mo.',
    rates: [
      [
        'Talaan ng kontribusyon sa SSS',
        '5% ng sahod, binibilang nang tig-₱500 mula ₱5,000 hanggang ₱35,000.',
      ],
      ['Abiso ng PhilHealth', '2.5% ng basic pay, mula ₱10,000 hanggang ₱100,000.'],
      ['Abiso sa kontribusyon ng Pag-IBIG', '2% ng sahod, hanggang ₱200.'],
      [
        'Batas sa buwis sa kita',
        'ang taunang talaan mula Enero 2023. Walang buwis ang unang ₱90,000 ng 13th month at iba pang bonus. Kung Minimum wage ang pinili, walang buwis ang basic pay, pero may buwis ang buong basic pay kapag lumampas sa minimum. Para sa minimum wage, palagay lang namin kung paano binubuwisan ang bonus na lampas ₱90,000, at hinihintay pa ang pagsusuri ng eksperto sa payroll.',
      ],
      ['Abiso sa 13th month pay', 'ikalabindalawang bahagi ng basic pay na kinita sa buong taon.'],
      ['Batas ng GSIS', '9% ng basic pay ang bayad ng taga-gobyerno sa GSIS kapalit ng SSS.'],
      [
        'Mga tuntunin sa badyet ng gobyerno para sa 2026',
        'PERA na ₱2,000 bawat buwan, bonus na katumbas ng dalawang buwang sahod, at ₱5,000 cash gift. Hindi pa napipirmahan ang badyet para sa 2027.',
      ],
      [
        'Tuntunin sa buwis ng freelance',
        '8% ng kitang lampas ₱250,000 bawat taon, para sa kitang hanggang ₱3 milyon. Nagbabayad ang freelancer ng 15% sa SSS, 5% sa PhilHealth at 4% sa Pag-IBIG, sa parehong mga limitasyon.',
      ],
      [
        'Mga allowance na walang buwis',
        'rice allowance hanggang ₱2,500 bawat buwan. May buwis ang fixed na allowance.',
      ],
      [
        'Handbook ng benepisyo sa paggawa',
        'dagdag na 10% o higit pa para sa oras mula 10 pm hanggang 6 am.',
      ],
    ],
    checked: (date, version) =>
      `Noong ${date}, binasa sa opisyal na dokumento ang karamihan ng mga numero. Sa ibang nailathalang gabay lang nakumpirma ang rate ng PhilHealth para sa 2026, at hindi nabuksan ang pinakabagong abiso sa 13th month. Walang nakitang bagong talaan para sa 2027. Bersiyon ng mga rate: ${version}.`,
    leftOutTitle: 'Ang hindi kasama',
    leftOut:
      'Overtime, holiday pay, hazard pay, utang, bahagi lang ng taon, at higit sa isang employer. Sa gobyerno, hindi kasama ang allowance sa uniporme at medikal. Sa freelance, ilagay ang gastos sa negosyo bilang iba pang gastos.',
    privacyTitle: 'Ang iyong privacy',
    privacy:
      'Walang account, walang ads at walang tracking. Walang server ang app na tumatanggap ng mga inilagay mo, at wala itong sine-save sa device mo. Nakikita ng kompanyang nagho-host ng page na ito ang IP address mo, gaya sa anumang website, pero hindi ang mga inilalagay mo. Mabubura ang mga numero kapag ni-reload ang page. Kung magpalit ka ng wika o kulay, nasa address lang ng page ang pinili mo. Makikita ang sahod mo sa file o PDF na ise-save mo, kaya ingatan ito.',
  },

  footer: {
    estimate: (date) =>
      `Tantiya ito para sa buong taon sa isang trabaho, gamit ang mga rate na nailathala hanggang ${date}. Wala pang eksperto sa payroll na sumuri nito. Kumpirmahin ang alok sa employer.`,
    rates: (version) =>
      `Pangunahing rate para sa pribadong empleyado: SSS 5% ng sahod hanggang ₱35,000. PhilHealth 2.5% ng sahod mula ₱10,000 hanggang ₱100,000. Pag-IBIG 2% hanggang ₱200. Talaan ng buwis mula Enero 2023, at walang buwis ang ₱90,000 na bonus. Bersiyon ng mga rate: ${version}.`,
  },
  reviewed: 'Disyembre 31, 2026',
}
