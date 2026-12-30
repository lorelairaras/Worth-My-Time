import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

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
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([])
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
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
  await page.getByRole('button', { name: /New offer, basic pay each month/ }).click()
  await expect(salary).toBeFocused()
  await salary.fill('60000')
  await expect(verdict(page)).toContainText('₱5,500 more')
})

test('says when a kind of work is not covered', async ({ page }) => {
  await page.getByRole('combobox', { name: 'New offer Kind of work' }).selectOption('Government')
  await expect(verdict(page)).toHaveText('This kind of work is not covered yet.')
  await expect(page.getByText(/GSIS/)).toBeVisible()
  await expect(page.locator('.breakdown')).toHaveCount(0)
})

test('sliders work from the keyboard and can update the offer', async ({ page }) => {
  const days = page.getByRole('slider', { name: /Onsite days/ })
  await days.focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft')
  await expect(days).toHaveValue('17')
  await expect(page.locator('.tried')).toContainText('more than your current job')
  await expect(verdict(page)).toContainText('₱5,500 more')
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
  await expect(terms).toContainText('No basic pay up to ₱5 million would match')

  await field(page, 'Current job', 'Basic pay each month').fill('20249')
  await field(page, 'New offer', 'Basic pay each month').fill('20250')
  await choose(page, 'New offer', 'Remote')
  await field(page, 'New offer', 'Other costs each month').fill('1500')
  await expect(terms).toContainText('just past a step in SSS contributions')
  await expect(terms).not.toContainText('already matches')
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

test('reset asks first', async ({ page }) => {
  const salary = field(page, 'Current job', 'Basic pay each month')
  await salary.fill('30000')
  await page.getByRole('button', { name: 'Reset to the example' }).click()
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(salary).toHaveValue('30,000')
  await page.getByRole('button', { name: 'Reset to the example' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Reset to the example' }).click()
  await expect(salary).toHaveValue('45,000')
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

test('fits narrow screens and large text', async ({ page }) => {
  const overflow = () =>
    page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  await page.setViewportSize({ width: 320, height: 640 })
  await field(page, 'New offer', 'Basic pay each month').fill('5000000')
  await field(page, 'New offer', 'Other bonuses each year').fill('10000000')
  expect(await overflow()).toBeLessThanOrEqual(0)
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
  await expect(slider).toHaveAttribute('aria-valuetext', /^₱22,965,/)
  await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled()

  await page.getByRole('button', { name: /^Try ₱/ }).click()
  await expect(page.getByText('This is above minimum wage')).toBeVisible()
  await page.getByRole('button', { name: 'Use these terms in the offer' }).click()
  await expect(kind).toHaveValue('private')
  await expect(tax).not.toHaveText('₱0.00')

  await kind.selectOption('Minimum wage')
  await expect(page.getByRole('button', { name: /Above ₱30,000, choose Private/ })).toBeVisible()
})
