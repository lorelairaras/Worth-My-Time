import type { FieldName, Kind, OwnType, Side, Unit } from '../form/fields'
import type { Mode } from '../engine/estimate'

const plural = (n: number, text: string, one: string) => `${text} ${one}${n === 1 ? '' : 's'}`
const moreOrLess = (more: boolean) => (more ? 'more' : 'less')

/**
 * Every word the app shows. Other languages must have the same shape, so a
 * missing translation is a build error. Numbers arrive already formatted.
 */
export const en = {
  title: 'Worth My Time PH: job offer calculator for the Philippines',
  skip: 'Skip to the answer',
  settings: {
    language: 'Language',
    theme: 'Colors',
    light: 'Light',
    dark: 'Dark',
  },
  close: 'Close',
  newTab: 'opens in a new tab',

  intro: {
    question: 'Is the new job worth your time?',
    lead: 'Compare two jobs in the Philippines by what you keep and the hours they take. The numbers below are made up, so type over them.',
    stays: 'What you type stays in this browser tab. We never see or store it.',
  },

  sides: { a: 'Current job', b: 'New offer' } as Record<Side, string>,
  groups: {
    pay: 'Pay',
    time: 'Time',
    costs: 'Costs of working',
    extras: 'Bonuses and benefits',
    more: 'More pay and benefits',
    moreHint: '14th month, allowances, night pay, paid leave, signing bonus',
  },
  kind: {
    label: 'Kind of work',
    /** Shown for the kinds of work chosen. */
    hints: {
      private: 'Private: fixed monthly pay from a company.',
      minimum:
        'Minimum wage: if you are paid by the day, enter your daily pay times your workdays each month.',
      daily: 'Daily paid: paid by the day, above the minimum wage.',
      government:
        'Government: regular staff of a national office. Local government pay can differ.',
      freelance: 'Freelance: clients pay you, and you pay your own tax and contributions.',
    } as Record<Kind, string>,
    names: {
      private: 'Private',
      minimum: 'Minimum wage',
      daily: 'Daily paid',
      government: 'Government',
      freelance: 'Freelance',
    } as Record<Kind, string>,
    /** What the figures take for granted, shown beside the answer. */
    assumes: {
      daily:
        'Daily paid: every workday you enter counts as paid. Unpaid holidays or absences would lower the pay.',
      government:
        'Government: a regular employee for a full year with a satisfactory rating. It counts PERA, the mid-year and year-end bonuses, the ₱5,000 cash gift and the ₱5,000 productivity incentive.',
      freelance:
        'Freelance: all income is from self-employment, on the 8% income tax option, and you pay your own SSS, PhilHealth and Pag-IBIG in full.',
    } as Partial<Record<Kind, string>>,
  },
  mode: {
    label: 'Where you work',
    names: { remote: 'Remote', hybrid: 'Hybrid', onsite: 'Onsite' } as Record<Mode, string>,
    everyDay: 'Every workday',
  },
  fields: {
    salary: { label: 'Basic pay each month' },
    rate: { label: 'Pay each day', hint: 'Basic pay for one workday.' },
    income: { label: 'Income each month', hint: 'What clients pay you, before tax.' },
    days: { label: 'Workdays each month' },
    onsiteDays: { label: 'Onsite days each month' },
    hours: { label: 'Hours each workday', hint: 'Count unpaid breaks if you cannot leave.' },
    minutes: { label: 'Travel time', hint: 'There and back, on an onsite day.' },
    fare: { label: 'Fare or fuel', hint: 'There and back, on an onsite day.' },
    meals: { label: 'Extra food', hint: 'What you spend above eating at home.' },
    other: { label: 'Other costs each month', hint: 'Internet, power, parking, rent near work.' },
    bonus: {
      label: 'Other bonuses each year',
      hint: 'Leave out the 13th month. It is added for you.',
    },
    hmo: {
      label: 'HMO value each year',
      hint: 'Private health cover. Enter what it would cost you, not its limit.',
    },
    extra: {
      label: '14th month and beyond',
      hint: 'Extra months of basic pay each year. Enter 1 for a 14th month.',
    },
    allowance: {
      label: 'Allowances each month',
      hint: 'Fixed transport, meal or phone allowance. It is taxed.',
    },
    rice: { label: 'Rice allowance each month', hint: 'Tax-free up to ₱2,500.' },
    night: {
      label: 'Night hours each workday',
      hint: 'Hours from 10 pm to 6 am, without unpaid breaks. Adds the legal 10%.',
    },
    leave: { label: 'Paid leave each year', hint: 'Days off with pay, such as vacation leave.' },
    signing: {
      label: 'Signing bonus',
      hint: 'Paid once, so it is shown apart. Ask if you must return it when you leave early.',
    },
  } as Record<FieldName, { label: string; hint?: string }>,
  own: {
    title: 'Your own items',
    hint: 'Add any other benefit or cost, such as a car plan, free meals or a gym fee. Items that are not cash are listed but not added to your pay.',
    add: 'Add an item',
    full: (most: number) => `You can add up to ${most} items.`,
    unnamed: (n: number) => `Your item ${n}`,
    name: 'Name',
    type: 'How it counts',
    types: {
      taxed: 'Cash each month, taxed',
      taxFree: 'Cash each month, tax-free',
      bonus: 'Cash each year, as a bonus',
      perk: 'Not cash, worth each year',
      cost: 'A cost each month',
    } as Record<OwnType, string>,
    remove: 'Remove',
    removeNamed: (name: string) => `Remove ${name}`,
    doesNotFit: 'Not for this kind of work',
  },
  file: {
    save: 'Save to a file',
    open: 'Open a file',
    note: 'To keep your numbers, save them to a file on your own device. The file shows your pay, so keep it private.',
    saved: 'Your browser is saving the file. Check your downloads.',
    opened: 'File opened. It replaced your numbers.',
    undo: 'Undo',
    undone: 'Your earlier numbers are back.',
    failed: 'That file could not be read. Choose one saved from this app. Nothing was changed.',
  },
  /** Short beside a field, and in full for screen readers. */
  units: { days: 'days', hours: 'hours', minutes: 'min', months: 'months' } as Record<Unit, string>,
  unitsInFull: {
    days: 'days',
    hours: 'hours',
    minutes: 'minutes',
    months: 'months',
    money: 'pesos',
  } as Record<Unit | 'money', string>,
  thirteenth: {
    label: '13th month pay',
    needsPay: 'Enter pay first',
    government: (amount: string) => `${amount} in yearly bonuses`,
  },
  none: 'None',

  problems: {
    enter: (money: boolean, min: string, max: string) =>
      `Enter ${money ? 'an amount' : 'a number'} from ${min} to ${max}.`,
    useZero: 'Use 0 if there is none.',
    commas: 'Check the commas, and use at most two decimal places.',
    numbersOnly: (min: string, max: string) => `Use numbers only, from ${min} to ${max}.`,
    aboveMinimumWage: (max: string) =>
      `Enter your minimum-wage pay for a month, up to ${max}. If you earn more, choose Private.`,
    whole: 'Use a whole number.',
    quarter: 'Use steps of 0.25, such as 7.5.',
    fewerOnsite: (days: number) =>
      days === 1
        ? 'With 1 workday, choose Remote or Onsite.'
        : `Use fewer than ${days} onsite days, or choose Onsite.`,
    over24: 'Work and travel add up to more than 24 hours.',
    nightOver: 'Night hours cannot be more than the hours each workday.',
    leaveOver: 'Leave must be shorter than the workdays in a year.',
    fix: (problems: number) => `Fix ${problems === 1 ? 'this' : 'these'} to see the answer.`,
  },

  hours: (n: string) => `${n} h`,
  workdays: (n: number, text: string) => plural(n, text, 'workday'),
  onsiteDays: (n: number, text: string) => plural(n, text, 'onsite day'),

  verdict: {
    bothLose: 'With these numbers, both jobs cost you more than they pay.',
    offerLoses: 'With these numbers, the new offer costs you more than it pays.',
    currentLoses:
      'With these numbers, your current job costs you more than it pays. The new offer leaves you ahead.',
    same: 'Both jobs leave you the same each month and pay the same per hour.',
    sameMonth: (hour: string, more: boolean) =>
      `Both jobs leave you the same each month, but the new offer pays ${hour} ${moreOrLess(more)} per hour.`,
    sameHour: (month: string, more: boolean) =>
      `The new offer leaves you ${month} ${moreOrLess(more)} each month and pays the same per hour.`,
    both: (month: string, monthMore: boolean, hour: string, hourMore: boolean) =>
      `The new offer leaves you ${month} ${moreOrLess(monthMore)} each month${monthMore === hourMore ? ' and' : ', but'} pays ${hour} ${moreOrLess(hourMore)} per hour.`,
  },
  /** On the sign in the picture. At most 12 letters. */
  signs: {
    excited: 'SULIT!',
    happy: 'SULIT',
    calm: 'SAME',
    tired: 'TIRING',
    sad: 'PAYS LESS',
    puzzled: 'WAIT',
  },
  peek: { month: 'a month', hour: 'an hour', check: 'Check your entries', go: 'See answer' },
  answer: {
    figures: 'The two jobs in numbers',
    label: 'Answer',
    month: 'Left each month after costs',
    hour: 'Earned per hour, with travel',
    atALoss: 'At a loss',
    blocks: 'One month, one block per hour',
    travel: 'Travel',
    time: (work: string, travel: string | null) =>
      travel ? `${work} work and ${travel} travel` : `${work} work`,
    blocksLabel: (days: string, work: string, travel: string | null, onsite: string) =>
      travel
        ? `${days} of ${work}, with ${travel} of travel on ${onsite}`
        : `${days} of ${work}, with no travel`,
    note: 'The monthly figure leaves out 13th month pay and bonuses. The figure per hour includes them, after tax.',
    leave: 'Paid leave is spread over the year, so the hours are a little below a full month.',
    signing: (job: string, amount: string) =>
      `${job}: a signing bonus of ${amount} before tax, paid once. It is not counted above.`,
    share: 'Share a summary',
    print: 'Print or save as PDF',
  },

  terms: {
    title: 'What to ask for',
    currentLoses:
      'Your current job costs more than it pays with these numbers, so there is no amount per hour to match. Any offer that leaves you with cash is ahead.',
    earns: (hour: string) => `Your current job earns you ${hour} per hour.`,
    alreadyWithin: 'The offer already matches or beats that, within these limits:',
    already: 'The offer already matches or beats that.',
    either: 'The offer would match that with either of these:',
    one: 'The offer would match that with this:',
    nothing: (max: string) => `No pay up to ${max} would match that with these hours and costs.`,
    per: { salary: 'a month', rate: 'a day', income: 'a month' },
    basic: { salary: 'basic pay', rate: 'basic pay', income: 'income' },
    onSchedule: (basic: string, atLeast: boolean) =>
      `${basic}${atLeast ? ' at least' : ''}, on the offered schedule.`,
    sssStep:
      'The offer is just past a step in SSS contributions, so it leaves slightly less than this lower pay.',
    allowsForTax: 'This allows for income tax, because it is above the minimum wage.',
    tryPay: (amount: string) => `Try ${amount}`,
    atMost: (days: string) => `${days} at most`,
    remote: 'Fully remote',
    eachMonth: (pay: string) => `each month, at the offered ${pay}.`,
    everyWorkday: 'That is every workday.',
    onsiteNotEnough: (pay: string) =>
      `Fewer onsite days would not be enough on their own at ${pay}.`,
    tryOther: 'Try other terms',
    sliderValue: (value: string, hour: string) => `${value}, ${hour} per hour`,
    chart: 'Earned per hour by onsite days. Solid bars match or beat your current job.',
    chartLabel: (
      trend: 'falls' | 'rises' | 'same',
      first: string,
      last: string,
      passing: number,
      all: number,
      reference: string
    ) =>
      `Earned per hour ${trend === 'same' ? 'stays the same,' : trend} from ${first} with no onsite days to ${last} with every day onsite. ${passing} of ${all} choices match or beat ${reference}.`,
    current: (hour: string) => `Current job ${hour}`,
    leaves: (cash: string, time: string) =>
      `These terms leave you ${cash} a month and take ${time}.`,
    loses: 'That costs you more than it pays over a year.',
    eachHour: (hour: string) => `Each hour earns ${hour},`,
    gap: (gap: string, more: boolean) => `${gap} ${moreOrLess(more)} than your current job.`,
    noGap: 'the same as your current job.',
    endsExemption: 'This is above minimum wage, so all basic pay counts for income tax.',
    use: 'Use these terms in the offer',
    undo: 'Undo',
  },

  // A ready message to a recruiter or a manager. Square brackets mark what the person fills in.
  message: {
    worth: 'You deserve a job that lets you live, not only survive. It is okay to ask for more.',
    open: 'Write a message',
    title: 'Ask for better terms',
    intro:
      'Change anything you like, then copy it into your email or chat. This app does not send it.',
    about: 'What to ask for',
    abouts: {
      tried: 'Offer: the terms I tried',
      either: 'Offer: pay or onsite days',
      pay: 'Offer: more pay',
      days: 'Offer: fewer onsite days',
      allowance: 'Current job: an allowance',
    },
    language: 'Language of the message',
    box: 'Your message',
    tips: 'Fill in the parts in [brackets] and check every number. The message leaves out your current pay on purpose. Changing the offer or the sliders writes a new one.',
    government:
      'Government pay usually follows a salary grade, so there may be less room to change it.',
    fillIn: 'Fill in the parts in [brackets] before you send it.',
    restart: 'Undo my changes',

    greeting: 'Hi [name],',
    thanks:
      'Thank you for the offer for the [position] role. I am interested, and I would like to talk about the terms.',
    amount: {
      salary: (pay: string) => `basic pay of ${pay} a month`,
      rate: (pay: string) => `basic pay of ${pay} a day`,
      income: (pay: string) => `pay of ${pay} a month`,
    },
    remote: 'a fully remote schedule',
    onsite: 'a fully onsite schedule',
    someDays: (days: string) => `${days} a month at most, with the rest remote`,
    askPay: (amount: string, offered: string) =>
      `Could you offer ${amount}, instead of ${offered}?`,
    askDays: (schedule: string, amount: string) =>
      `Could you offer ${schedule}? The offered ${amount} works for me.`,
    askBoth: (amount: string, schedule: string) => `Could you offer ${amount}, and ${schedule}?`,
    askEither: 'Could you offer one of these?',
    payOption: (amount: string) => `${amount}, on the offered schedule`,
    daysOption: (schedule: string, amount: string) => `${schedule}, at the offered ${amount}`,
    becauseTravel:
      'I ask because travel on onsite days takes time and money, and I want to do this job well for the long term.',
    becauseTime:
      'I ask because I compared the pay with the hours and the costs of working, and I want to do this job well for the long term.',
    discuss: 'I am happy to discuss this and find a setup that works for both of us.',
    closing: 'Thank you,\n[your name]',
    allowance: [
      'I would like to revisit my current pay, in light of my responsibilities and contributions over the past [number] months.',
      'Given my role and the expectations around [specific tasks], could we explore adding a regular allowance on top of my basic pay? It could be for [transport, communication or performance].',
      'I am happy to discuss this and find a setup that works well for both the business and me.',
    ],
  },

  breakdown: {
    title: 'How we got these numbers',
    entered: 'What was entered',
    month: 'A regular month',
    year: 'The whole year',
    time: 'Time each month',
    notUsed: 'Not used',
    rows: {
      basic: 'Basic pay or income',
      nightPay: 'Night pay',
      allowances: 'Allowances',
      sss: 'SSS',
      gsis: 'GSIS',
      philHealth: 'PhilHealth',
      pagIbig: 'Pag-IBIG',
      tax: 'Income tax',
      takeHome: 'Take-home pay',
      fare: 'Fare or fuel',
      meals: 'Extra food',
      other: 'Other work costs',
      taxFree: 'Tax-free cash',
      left: 'Left after costs',
      twelve: '12 regular months',
      thirteenth: '13th month pay',
      governmentBonus: 'Government bonuses',
      bonuses: 'Other bonuses',
      bonusTax: 'Extra tax on bonuses above ₱90,000',
      leftYear: 'Left for the year',
      hmo: 'HMO value, not cash',
      perks: 'Your own items, not cash',
      signing: 'Signing bonus, once, before tax',
      work: 'Work',
      travel: 'Travel',
      total: 'Total',
      hourly: 'Earned per hour',
    },
  },
  shortNames: {
    title: 'What the short names mean',
    list: [
      ['SSS', 'Social Security System. It pays pensions, sick leave and maternity leave.'],
      ['GSIS', 'Government Service Insurance System. It is like SSS, for government workers.'],
      ['PhilHealth', 'Philippine Health Insurance Corporation. It pays part of hospital bills.'],
      [
        'Pag-IBIG',
        'Home Development Mutual Fund. It is a savings fund that also gives home loans.',
      ],
      ['HMO', 'Health maintenance organization. It is private health cover from an employer.'],
      ['PERA', 'Personnel Economic Relief Allowance. Government workers get ₱2,000 a month.'],
      ['13th month', 'One more month of basic pay each year. The law requires it for employees.'],
      ['h and min', 'Hours and minutes.'],
    ] as [name: string, meaning: string][],
  },

  share: {
    withAmounts: 'Include peso amounts',
    copy: 'Copy text',
    copied: 'Copied.',
    blocked: 'Your browser blocked copying. Select the text above and copy it.',
    aboutTheSame: 'about the same',
    change: (percent: string, more: boolean) => `${percent}% ${moreOrLess(more)}`,
    paying: (a: string, b: string) =>
      `I compared a job with ${a} basic pay or income a month and an offer with ${b}.`,
    payChange: (change: string) =>
      `I compared my job with an offer whose basic pay or income is ${change}.`,
    keep: (b: string, a: string) =>
      `After tax, contributions and work costs, I would keep ${b} a month instead of ${a}.`,
    hour: (b: string, a: string) => `Counting travel, each hour would earn ${b} instead of ${a}.`,
    hourChange: (change: string) =>
      `After tax, work costs and travel time, each hour would earn ${change}.`,
    loses: {
      both: 'Both jobs cost more than they pay.',
      offer: 'The offer costs more than it pays.',
      current: 'My job costs more than it pays.',
    },
    sameTime: 'Both take about the same time.',
    time: (n: number, text: string, more: boolean) =>
      `It would take ${text} ${more ? 'more' : 'fewer'} ${n === 1 ? 'hour' : 'hours'} a year.`,
    signature: 'Estimated with Worth My Time PH.',
  },

  reset: {
    action: 'Reset to the example',
    title: 'Reset both jobs?',
    warning: 'Everything you typed is replaced with the made-up example. This cannot be undone.',
  },

  how: {
    title: 'How it works',
    sections: [
      [
        'What you keep',
        'Pay, less your contributions and income tax, less what the job costs you. Tax is spread evenly over the year, so a real payslip can differ from month to month.',
      ],
      [
        'What an hour earns',
        'What is left for the year, including bonuses, divided by all hours of work and travel. HMO is shown separately because you cannot spend it. A signing bonus is shown separately because you get it only once.',
      ],
      [
        'What to ask for',
        'The lowest whole-peso pay, or the most onsite days, that keeps each hour worth at least what it is now. It says nothing about growth, safety, or how the job feels.',
      ],
    ] as [title: string, text: string][],
    ratesTitle: 'Rates used',
    links: 'These links open the official documents in a new tab, so your entries stay here.',
    /** In the order of `sources` in HowItWorks.tsx. */
    rates: [
      [
        'SSS contribution table',
        '5% of your pay, counted in steps of ₱500 from ₱5,000 to ₱35,000.',
      ],
      ['PhilHealth notice', '2.5% of basic pay, counted from ₱10,000 to ₱100,000.'],
      ['Pag-IBIG contribution notice', '2% of pay, up to ₱200.'],
      [
        'Income tax law',
        'the yearly table in force since January 2023. The first ₱90,000 of 13th month and other bonuses is tax-free. If you choose Minimum wage, basic pay is not taxed, but after a raise above the minimum all of it counts for income tax. For minimum-wage earners, how the part of bonuses above ₱90,000 is taxed is our assumption, waiting for a payroll review.',
      ],
      ['13th month pay notice', 'one twelfth of the basic pay you earn in the year.'],
      [
        'Government insurance law',
        'government workers pay 9% of basic pay to GSIS in place of SSS.',
      ],
      [
        'Government budget rules for 2026',
        'PERA of ₱2,000 a month, bonuses of two months of pay, and a ₱5,000 cash gift. The 2027 budget was not yet signed.',
      ],
      [
        'Freelance tax rules',
        '8% of income above ₱250,000 a year, for income up to ₱3 million. Freelancers pay 15% to SSS, 5% to PhilHealth and 4% to Pag-IBIG, within the same limits.',
      ],
      ['Tax-free allowances', 'rice allowance up to ₱2,500 a month. Fixed allowances are taxed.'],
      ['Labor benefits handbook', 'at least 10% more for hours from 10 pm to 6 am.'],
    ] as [link: string, text: string][],
    checked: (date: string, version: string) =>
      `On ${date}, most figures were read in official documents. PhilHealth's 2026 rate was confirmed only through other published guides, and the latest 13th month notice could not be opened. No newer schedule for 2027 was found. Rates version ${version}.`,
    leftOutTitle: 'What it leaves out',
    leftOut:
      'Overtime, holiday pay, hazard pay, loans, part of a year, and more than one employer. For government work, it leaves out uniform and medical allowances. For freelance work, enter business expenses as other costs.',
    privacyTitle: 'Your privacy',
    privacy:
      'There is no account, no ads and no tracking. The app has no server that receives your entries, and it keeps nothing on your device. The company that hosts this page can see your IP address, as with any website, but not what you type. Reloading the page clears your numbers. If you change the language or colors, that choice is kept in the page address only. A file or PDF you save shows your pay, so keep it somewhere private.',
  },

  footer: {
    estimate: (date: string) =>
      `A planning estimate for a full year in one job, using rates published as of ${date}. No payroll professional has reviewed it. Confirm an offer with the employer.`,
    rates: (version: string) =>
      `Main rates for private employees: SSS 5% of pay up to ₱35,000. PhilHealth 2.5% of pay from ₱10,000 to ₱100,000. Pag-IBIG 2% up to ₱200. Income tax table in force since January 2023, with ₱90,000 of bonuses tax-free. Rates version ${version}.`,
  },
  reviewed: '31 December 2026',
}

export type Text = typeof en
