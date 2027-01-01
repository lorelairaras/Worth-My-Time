import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

const verdict = (page: Page) => page.locator('.verdict')
const field = (page: Page, side: string, label: string) =>
  page.getByRole('textbox', { name: `${side} ${label}`, exact: true })
const choose = (page: Page, side: string, mode: string) =>
  page
    .getByRole('radiogroup', { name: `${side} Where you work` })
    .getByRole('radio', { name: mode })
    .check()
const noSeriousProblems = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag2aaa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([])
}

test.beforeEach(async ({ page }) => {
  await page.goto('./')
})

test('answers for the example offers', async ({ page }) => {
  await expect(verdict(page)).toHaveText(
    'The new offer leaves you ₱5,500 more each month, but pays ₱15.44 less per hour.'
  )
  await expect(page.getByText('₱63,933 a month')).toBeVisible()
  await expect(page.getByText('17 onsite days at most')).toBeVisible()
  await noSeriousProblems(page)
})

test('editing one job leaves the other alone', async ({ page }) => {
  await field(page, 'New offer', 'Basic pay each month').fill('70000')
  await field(page, 'New offer', 'Basic pay each month').blur()
  await expect(field(page, 'New offer', 'Basic pay each month')).toHaveValue('70,000')
  await expect(field(page, 'Current job', 'Basic pay each month')).toHaveValue('45,000')
  await expect(verdict(page)).toContainText('and pays')
})

test('hybrid asks for onsite days and removes most travel', async ({ page }) => {
  await expect(page.locator('.travel')).toHaveCount(44)
  await choose(page, 'New offer', 'Hybrid')
  await expect(field(page, 'New offer', 'Onsite days each month')).toHaveValue('8')
  await expect(page.locator('.travel')).toHaveCount(16)
  await expect(verdict(page)).toContainText('₱10,400 more each month and pays ₱41.46 more')
  await choose(page, 'New offer', 'Remote')
  await expect(page.locator('.sheet').getByText('Travel time')).toHaveCount(0)
  await expect(page.getByRole('slider')).toHaveCount(1)
})

test('a mistake removes the answer, explains itself and links to the field', async ({ page }) => {
  const salary = field(page, 'New offer', 'Basic pay each month')
  await salary.fill('')
  await salary.blur()
  await expect(verdict(page)).toHaveText('Fix this to see the answer.')
  await expect(page.getByText('What to ask for')).toHaveCount(0)
  await expect(salary).toHaveAttribute('aria-invalid', 'true')
  await noSeriousProblems(page)
  await page.getByRole('button', { name: /New offer, Basic pay each month/ }).click()
  await expect(salary).toBeFocused()
  await salary.fill('60000')
  await expect(verdict(page)).toContainText('₱5,500 more')

  // Monthly pay does not depend on workdays, so its 13th month pay stays.
  await field(page, 'New offer', 'Workdays each month').fill('x')
  await expect(page.getByText('Enter pay first')).toHaveCount(0)
})

test('every kind of work gets an answer, with what it takes for granted', async ({ page }) => {
  const kind = page.getByRole('combobox', { name: 'New offer Kind of work' })
  const row = (name: string) =>
    page
      .getByRole('row', { name: new RegExp(`^${name}`) })
      .getByRole('cell')
      .last()

  await kind.selectOption('Government')
  await field(page, 'New offer', 'Basic pay each month').fill('30000')
  await expect(row('GSIS')).toHaveText('−₱2,700.00')
  await expect(row('SSS')).toHaveText('₱0.00')
  await expect(page.locator('.notes')).toContainText('satisfactory rating')
  await noSeriousProblems(page)

  await kind.selectOption('Freelance')
  await expect(field(page, 'New offer', 'Income each month')).toHaveValue('50,000')
  await expect(row('SSS')).toHaveText('−₱5,280.00')
  await expect(row('13th month pay')).toHaveText('₱0.00')
  await expect(page.locator('.notes')).toContainText('8% income tax option')
  await noSeriousProblems(page)

  await kind.selectOption('Daily paid')
  await field(page, 'New offer', 'Pay each day').fill('800')
  await expect(row('Basic pay or income')).toHaveText('₱17,600.00')
  await expect(page.getByRole('slider', { name: 'Pay each day' })).toBeVisible()
  await noSeriousProblems(page)
})

test('extra pay and paid leave are optional and change the answer', async ({ page }) => {
  await page.getByText('More pay and benefits').click()
  await field(page, 'New offer', '14th month and beyond').fill('1')
  await field(page, 'New offer', 'Paid leave each year').fill('12')
  await field(page, 'New offer', 'Signing bonus').fill('50000')
  await expect(page.getByRole('row', { name: /^Other bonuses/ })).toContainText('₱60,000.00')
  await expect(page.locator('.notes')).toContainText('signing bonus of ₱50,000 before tax')
  await expect(page.locator('.notes')).toContainText('Paid leave is spread')
  await noSeriousProblems(page)

  // A mistake in a folded part opens it again.
  await field(page, 'New offer', 'Paid leave each year').fill('x')
  await page.getByText('More pay and benefits').click()
  await page.getByRole('button', { name: /New offer, Paid leave each year/ }).click()
  await expect(field(page, 'New offer', 'Paid leave each year')).toBeFocused()
})

test('people can add, count and remove their own items', async ({ page }) => {
  await page.getByRole('button', { name: 'Add an item' }).click()
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
  await page.keyboard.type('Gas card')
  // A new item does not count as cash until someone says so.
  await field(page, 'New offer', 'Gas card').fill('2000')
  await expect(verdict(page)).toContainText('₱5,500 more each month')
  await page.getByLabel('How it counts').selectOption('Cash each month, tax-free')
  await field(page, 'New offer', 'Gas card').fill('2000')
  await expect(page.getByRole('row', { name: /^Tax-free cash/ })).toContainText('₱2,000.00')
  await expect(verdict(page)).toContainText('₱7,500 more each month')
  await page.getByLabel('How it counts').selectOption('A cost each month')
  await expect(verdict(page)).toContainText('₱3,500 more each month')
  await noSeriousProblems(page)

  await field(page, 'New offer', 'Gas card').fill('')
  await page.getByRole('button', { name: /New offer, Gas card: Enter an amount/ }).click()
  await expect(field(page, 'New offer', 'Gas card')).toBeFocused()
  await page.getByRole('button', { name: 'Remove Gas card' }).click()
  await expect(page.getByRole('button', { name: 'Add an item' })).toBeFocused()
  await expect(verdict(page)).toContainText('₱5,500 more each month')
})

test('numbers can be saved to a file and opened again', async ({ page }) => {
  await field(page, 'New offer', 'Basic pay each month').fill('71234')
  await page.getByRole('button', { name: 'Add an item' }).click()
  await page.keyboard.type('Car plan')
  const waiting = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Save to a file' }).click()
  const download = await waiting
  expect(download.suggestedFilename()).toBe('worth-my-time.json')
  const path = await download.path()

  await page.reload()
  // Edited messages belong to the person, not to the file, so opening one keeps them.
  await page.getByRole('button', { name: 'Write a message' }).click()
  await page.locator('#message-text').fill('My own words')
  await page.keyboard.press('Escape')
  const picker = page.locator('input[type=file]')
  await picker.setInputFiles({
    name: 'other.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"hello":1}'),
  })
  await expect(page.getByText('Nothing was changed.')).toBeVisible()
  await expect(field(page, 'New offer', 'Basic pay each month')).toHaveValue('60,000')
  await picker.setInputFiles({
    name: 'worth-my-time.json',
    mimeType: 'application/json',
    buffer: readFileSync(path),
  })
  await expect(page.getByText('File opened.')).toBeVisible()
  await expect(field(page, 'New offer', 'Basic pay each month')).toHaveValue(/71,?234/)
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Car plan')
  // Visiting a box without typing keeps Undo. Typing removes it, with its message.
  const pay = field(page, 'New offer', 'Basic pay each month')
  await pay.focus()
  await pay.blur()
  await expect(page.locator('.file').getByRole('button', { name: 'Undo' })).toBeVisible()
  await pay.fill('1')
  await expect(page.getByText('File opened.')).toBeHidden()
  await pay.fill('71234')
  await page.locator('.file').getByRole('button', { name: 'Undo' }).click()
  await expect(field(page, 'New offer', 'Basic pay each month')).toHaveValue('60,000')
  await expect(page.getByRole('button', { name: 'Open a file' })).toBeFocused()
  await page.getByRole('button', { name: 'Write a message' }).click()
  await expect(page.locator('#message-text')).toHaveValue('My own words')
})

test('what the app says about a file stops when the numbers change', async ({ page }) => {
  const save = page.getByRole('button', { name: 'Save to a file' })
  await save.click()
  // A page cannot see whether a download finished, so it does not claim that.
  await expect(page.getByText('Check your downloads.')).toBeVisible()
  await field(page, 'New offer', 'Basic pay each month').fill('70000')
  await expect(page.getByText('Check your downloads.')).toBeHidden()
  // Old news stays gone, even when the same numbers come back.
  await field(page, 'New offer', 'Basic pay each month').fill('60000')
  await expect(verdict(page)).toContainText('₱5,500 more')
  await expect(page.getByText('Check your downloads.')).toBeHidden()
})

test('Back keeps the chosen language and colours in the address', async ({ page }) => {
  await page.evaluate(() => (location.hash = 'answer'))
  await page.getByRole('radio', { name: 'Filipino' }).check()
  await page.getByRole('radio', { name: 'Madilim' }).check()
  await page.goBack()
  await expect(page).toHaveURL(/lang=fil&theme=dark$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fil')
  await page.goForward()
  await expect(page).toHaveURL(/lang=fil&theme=dark#answer$/)
})

test('language and colours switch, and survive a reload without storage', async ({ page }) => {
  await page.getByRole('radio', { name: 'Filipino' }).check()
  await page.getByRole('radio', { name: 'Madilim' }).check()
  const html = page.locator('html')
  await expect(html).toHaveAttribute('lang', 'fil')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(verdict(page)).toContainText('Sa bagong alok')
  await noSeriousProblems(page)
  await page.reload()
  await expect(html).toHaveAttribute('lang', 'fil')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0)
})

test('sliders work from the keyboard and can update the offer', async ({ page }) => {
  const days = page.getByRole('slider', { name: /Onsite days/ })
  await days.focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft')
  await expect(days).toHaveValue('17')
  await expect(page.locator('.tried')).toContainText('more than your current job')
  await expect(verdict(page)).toContainText('₱5,500 more')
  await page.getByRole('button', { name: 'Undo' }).press('Enter')
  await expect(page.getByRole('slider', { name: /Basic pay/ })).toBeFocused()
  await days.focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft')
  await page.getByRole('button', { name: 'Use these terms in the offer' }).click()
  await expect(field(page, 'New offer', 'Onsite days each month')).toHaveValue('17')
  await expect(verdict(page)).toContainText('and pays')
  await expect(page.locator('#answer')).toBeFocused()
})

test('only suggests terms that would really match', async ({ page }) => {
  const terms = page.locator('.terms')
  await expect(terms).toContainText('would match that with either of these')
  await page.getByRole('button', { name: 'Try ₱63,933' }).click()
  await expect(page.getByRole('slider', { name: /Basic pay/ })).toHaveAttribute(
    'aria-valuetext',
    /₱63,933, ₱230\.58 per hour/
  )
  await expect(page.getByRole('slider', { name: /Basic pay/ })).toBeFocused()
  // Changing HMO does not affect these terms, so the sliders keep their place.
  await field(page, 'New offer', 'HMO value each year').fill('30000')
  await expect(terms.getByText('₱63,933', { exact: true })).toBeVisible()

  await field(page, 'New offer', 'Basic pay each month').fill('30000')
  await expect(terms).toContainText('would match that with this:')
  await expect(terms).toContainText('Fewer onsite days would not be enough')

  await field(page, 'Current job', 'Basic pay each month').fill('5000000')
  await expect(terms).toContainText('No pay up to ₱5,000,000 would match')

  await field(page, 'Current job', 'Basic pay each month').fill('20249')
  await field(page, 'New offer', 'Basic pay each month').fill('20250')
  await choose(page, 'New offer', 'Remote')
  await field(page, 'New offer', 'Other costs each month').fill('1500')
  await expect(terms).toContainText('just past a step in SSS contributions')
  await expect(terms).not.toContainText('already matches')
})

test('the pay slider can show the pay it suggests', async ({ page }) => {
  await choose(page, 'New offer', 'Remote')
  await field(page, 'New offer', 'Other costs each month').fill('0')
  await field(page, 'New offer', 'Basic pay each month').fill('100000')
  await page.getByRole('button', { name: /^Try ₱/ }).click()
  const pay = page.getByRole('slider', { name: /Basic pay/ })
  expect(Number(await pay.getAttribute('min'))).toBeLessThan(50_000)
  // A signing bonus is never counted, so adding one leaves the sliders alone.
  const before = await pay.inputValue()
  await page.locator('.more summary').click()
  await field(page, 'New offer', 'Signing bonus').fill('20000')
  await expect(pay).toHaveValue(before)
})

test('sliders restart when the current job changes', async ({ page }) => {
  const pay = page.getByRole('slider', { name: /Basic pay/ })
  await field(page, 'Current job', 'Basic pay each month').fill('200000')
  await pay.focus()
  await page.keyboard.press('End')
  await expect(pay).toHaveAttribute('aria-valuetext', /^₱[23]\d\d,/)
  await field(page, 'Current job', 'Basic pay each month').fill('45000')
  await expect(pay).toHaveAttribute('aria-valuetext', /^₱60,000,/)
})

test('a job at a loss has no hourly figure', async ({ page }) => {
  await field(page, 'New offer', 'Other costs each month').fill('90000')
  await expect(verdict(page)).toContainText('costs you more than it pays')
  await expect(page.locator('.figures')).toContainText('At a loss')
  await expect(page.locator('.tried')).toContainText('costs you more than it pays')
})

test('screen readers hear units', async ({ page }) => {
  await expect(field(page, 'New offer', 'Travel time')).toHaveAccessibleDescription(/^minutes/)
  await expect(field(page, 'New offer', 'Fare or fuel')).toHaveAccessibleDescription(/^pesos/)
})

test('the shared summary hides pay until asked', async ({ page }) => {
  await page.getByRole('button', { name: 'Share a summary' }).click()
  const text = page.locator('.share-text')
  await expect(text).toContainText('33% more')
  await expect(text).not.toContainText('₱')
  await noSeriousProblems(page)
  await page.getByLabel('Include peso amounts').check()
  await expect(text).toContainText('₱60,000')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Share a summary' })).toBeFocused()
})

test('writes a message to ask for better terms', async ({ page }) => {
  await page.getByRole('button', { name: 'Write a message' }).click()
  const dialog = page.getByRole('dialog', { name: 'Ask for better terms' })
  const message = dialog.getByRole('textbox', { name: 'Your message' })
  const about = dialog.getByRole('combobox', { name: 'What to ask for' })
  await expect(message).toHaveValue(/₱63,933[^]*17 onsite days/)
  // Pay in the current job stays out of it.
  await expect(message).not.toHaveValue(/45,000|230\.58/)
  await noSeriousProblems(page)

  // Edits belong to one message and are still there after looking at another, or closing.
  await message.fill('My own words')
  await about.selectOption('Current job: an allowance')
  await expect(message).toHaveValue(/regular allowance/)
  await dialog.getByRole('radio', { name: 'Filipino' }).check()
  await expect(message).toHaveValue(/Magandang araw po/)
  await expect(message).toHaveAttribute('lang', 'fil')
  await dialog.getByRole('radio', { name: 'English' }).check()
  await about.selectOption('Offer: pay or onsite days')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Write a message' })).toBeFocused()
  await page.getByRole('button', { name: 'Write a message' }).click()
  await about.selectOption('Offer: pay or onsite days')
  await expect(message).toHaveValue('My own words')
  await dialog.getByRole('button', { name: 'Undo my changes' }).click()
  await expect(message).toHaveValue(/₱63,933/)
  await expect(message).toBeFocused()

  await page.setViewportSize({ width: 320, height: 640 })
  expect(await dialog.evaluate((d) => d.scrollWidth - d.clientWidth)).toBeLessThanOrEqual(0)
  await dialog.getByRole('button', { name: 'Close' }).click()
  const pay = page.getByRole('slider', { name: /Basic pay/ })
  await pay.focus()
  await page.keyboard.press('End')
  await page.getByRole('button', { name: 'Write a message' }).click()
  await expect(about).toHaveValue('tried')
})

test('never offers a message for terms that leave the person worse off', async ({ page }) => {
  const options = async () => {
    await page.getByRole('button', { name: 'Write a message' }).click()
    const values = await page.locator('#message-ask option').allTextContents()
    await page.keyboard.press('Escape')
    return values
  }
  // ₱100 more pay, but every day onsite in place of 8.
  await choose(page, 'New offer', 'Hybrid')
  await field(page, 'New offer', 'Onsite days each month').fill('8')
  await page.getByRole('slider', { name: /Basic pay/ }).focus()
  await page.keyboard.press('ArrowRight')
  expect(await options()).toContain('Offer: the terms I tried')
  await page.getByRole('slider', { name: /Onsite days/ }).focus()
  await page.keyboard.press('End')
  expect(await options()).toEqual(['Current job: an allowance'])

  // A small raise above the minimum wage makes all of the pay taxable.
  await choose(page, 'New offer', 'Remote')
  await page.getByRole('combobox', { name: 'New offer Kind of work' }).selectOption('Minimum wage')
  await field(page, 'New offer', 'Basic pay each month').fill('29000')
  await page.getByRole('slider', { name: /Basic pay/ }).focus()
  await page.keyboard.press('ArrowRight')
  expect(await options()).not.toContain('Offer: the terms I tried')
})

test('reset asks first', async ({ page }) => {
  const salary = field(page, 'Current job', 'Basic pay each month')
  await page.getByRole('button', { name: 'Write a message' }).click()
  await page.locator('#message-text').fill('My own words')
  await page.keyboard.press('Escape')
  await salary.fill('30000')
  await page.getByRole('button', { name: 'Reset to the example' }).click()
  await noSeriousProblems(page)
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(salary).toHaveValue('30,000')
  await page.getByRole('button', { name: 'Reset to the example' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Reset to the example' }).click()
  await expect(salary).toHaveValue('45,000')
  // Everything typed goes, edited messages too.
  await page.getByRole('button', { name: 'Write a message' }).click()
  await expect(page.locator('#message-text')).toHaveValue(/₱63,933/)
})

test('explains itself in an accessible dialog', async ({ page }) => {
  await page.getByRole('button', { name: 'How it works' }).click()
  await expect(page.getByRole('dialog', { name: 'How it works' })).toBeVisible()
  await noSeriousProblems(page)
})

test('keeps pay in the browser', async ({ page, context }) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await field(page, 'New offer', 'Basic pay each month').fill('71234')
  await expect(verdict(page)).toContainText('more each month')
  const blocked = await page.evaluate(() =>
    fetch('/icon.svg').then(
      () => false,
      () => true
    )
  )
  expect(blocked).toBe(true)
  expect(requests.filter((url) => /71,?234/.test(url))).toEqual([])
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0)
  expect(await context.cookies()).toEqual([])
  await page.reload()
  await expect(field(page, 'New offer', 'Basic pay each month')).toHaveValue('60,000')
})

for (const address of ['./', './?lang=fil'])
  test(`fits narrow screens and large text at ${address}`, async ({ page }) => {
    await page.goto(address)
    const overflow = () =>
      page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
    await page.setViewportSize({ width: 320, height: 640 })
    await page.locator('#b-salary').fill('5000000')
    await page.locator('#b-bonus').fill('10000000')
    await page.locator('.more summary').click()
    await page.locator('.own .button').click()
    await page.keyboard.type('W'.repeat(40))
    expect(await overflow()).toBeLessThanOrEqual(0)
    // The smallest screen with the largest text. Amounts must grow too.
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'))
    expect(await overflow()).toBeLessThanOrEqual(0)
    const amount = page.locator('.figures tbody td').first()
    expect(await amount.evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(
      31
    )
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'))
    expect(await overflow()).toBeLessThanOrEqual(0)
  })

test('prints both offers without the controls', async ({ page, browserName }) => {
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByText('What was entered')).toBeVisible()
  await expect(page.locator('.sheet')).toBeHidden()
  await expect(page.locator('.terms')).toBeHidden()
  await expect(page.locator('footer')).toBeVisible()
  const answerEnds = await page
    .locator('.verdict')
    .evaluate((e) => e.getBoundingClientRect().bottom)
  const noteStarts = await page.locator('.basis').evaluate((e) => e.getBoundingClientRect().top)
  expect(noteStarts).toBeGreaterThanOrEqual(answerEnds)
  if (browserName !== 'chromium') return
  const pdf = (await page.pdf({ format: 'A4', preferCSSPageSize: true })).toString('latin1')
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1)
})

test('minimum-wage pay is not taxed until the pay goes up', async ({ page }) => {
  const kind = page.getByRole('combobox', { name: 'New offer Kind of work' })
  const tax = page
    .getByRole('row', { name: /^Income tax/ })
    .getByRole('cell')
    .last()
  await field(page, 'New offer', 'Basic pay each month').fill('22,964.58')
  await expect(tax).toHaveText('−₱31.07')
  await kind.selectOption('Minimum wage')
  await expect(tax).toHaveText('₱0.00')
  await noSeriousProblems(page)

  // The slider's lowest position is the exact pay offered.
  const slider = page.getByRole('slider', { name: 'Basic pay each month' })
  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuetext', /^₱23,000,/)
  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuetext', /^₱22,964\.58,/)
  await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled()

  await page.getByRole('button', { name: /^Try ₱/ }).click()
  await expect(page.getByText('This is above minimum wage')).toBeVisible()
  await page.getByRole('button', { name: 'Use these terms in the offer' }).click()
  await expect(kind).toHaveValue('private')
  await expect(tax).not.toHaveText('₱0.00')

  // What the sliders showed is what the offer becomes, even with an old hidden allowance.
  await page.getByText('More pay and benefits').click()
  await field(page, 'New offer', 'Allowances each month').fill('7000')
  await field(page, 'New offer', 'Basic pay each month').fill('22,964.58')
  await kind.selectOption('Minimum wage')
  await slider.press('End')
  const shown = (await page.locator('.tried').textContent())?.match(/₱[\d,]+/)?.[0] ?? 'nothing'
  await page.getByRole('button', { name: 'Use these terms in the offer' }).click()
  await expect(page.getByRole('row', { name: /^Left each month/ })).toContainText(shown)
  await field(page, 'New offer', 'Basic pay each month').fill('60000')

  await kind.selectOption('Minimum wage')
  await expect(
    page.getByRole('button', { name: /up to ₱30,000. If you earn more, choose Private/ })
  ).toBeVisible()
})

test('the picture follows where the new job is', async ({ page }) => {
  await page.goto('./')
  const scene = page.locator('.scene')
  const places = page.getByRole('radiogroup', { name: /New offer/ })
  await expect(scene).toHaveAttribute('data-place', 'onsite')
  await expect(scene).toContainText('TIRING')
  for (const place of ['Remote', 'Hybrid', 'Onsite']) {
    await places.getByRole('radio', { name: place }).check()
    await expect(scene).toHaveAttribute('data-place', place.toLowerCase())
  }
  // It is decoration: the headline already says the answer.
  await expect(scene).toHaveAttribute('aria-hidden', 'true')
})

for (const colorScheme of ['light', 'dark'] as const)
  test(`says what it does before the app starts, on a ${colorScheme} device`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.route('**/*.js', (route) => route.abort())
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Is the new job worth your time?'
    )
    await expect(page.getByText('take-home pay after SSS, PhilHealth, Pag-IBIG')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'What an hour earns' })).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    ).toBeLessThanOrEqual(0)
    await noSeriousProblems(page)
    await page.emulateMedia({ media: 'print' })
    await expect(page.getByRole('heading', { name: 'What an hour earns' })).toBeVisible()
  })

test('the app replaces the first page, and search tags are in the file itself', async ({
  page,
  request,
}) => {
  await expect(verdict(page)).toBeVisible()
  await expect(page.locator('.first-page')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page).toHaveTitle('Worth My Time PH: job offer calculator for the Philippines')

  const html = await (await request.get('./')).text()
  const home = 'https://lorelairaras.github.io/Worth-My-Time/'
  expect(html.match(/<title>/g)).toHaveLength(1)
  expect(html).toContain(
    '<title>Worth My Time PH: job offer calculator for the Philippines</title>'
  )
  expect(html).toContain(`<link rel="canonical" href="${home}">`)
  expect(html).toContain(`<meta property="og:image" content="${home}preview.png">`)
  const picture = await request.get('./preview.png')
  expect(picture.headers()['content-type']).toBe('image/png')
})
