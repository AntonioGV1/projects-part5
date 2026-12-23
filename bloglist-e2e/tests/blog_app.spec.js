const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: { name: 'Jose Antonio', username: 'josea', password: 'secreto123' }
    })

    await page.goto('http://localhost:5173')
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'josea', 'secreto123')

      await expect(page.getByText('Jose Antonio logged in')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'josea', 'incorrecta')

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Jose Antonio logged in')).not.toBeVisible()
    })

    test('after logging out the user is sent to the blog list', async ({ page }) => {
      await loginWith(page, 'josea', 'secreto123')
      await page.getByRole('button', { name: 'logout' }).click()

      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByRole('link', { name: 'login' })).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'josea', 'secreto123')
      await expect(page.getByText('Jose Antonio logged in')).toBeVisible()
    })

    test('a blog can be created', async ({ page }) => {
      await createBlog(page, 'Blog de prueba', 'Autor Prueba', 'https://example.com/prueba')

      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByRole('link', { name: 'Blog de prueba' })).toBeVisible()
    })

    describe('and a blog exists', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, 'Blog existente', 'Autor Uno', 'https://example.com/uno')
        await page.getByRole('link', { name: 'Blog existente' }).click()
      })

      test('a blog can be liked', async ({ page }) => {
        await expect(page.getByText('0 likes')).toBeVisible()

        await page.getByRole('button', { name: 'like' }).click()

        await expect(page.getByText('1 likes')).toBeVisible()
      })

      test('a blog can be deleted by its creator', async ({ page }) => {
        page.on('dialog', dialog => dialog.accept())

        await page.getByRole('button', { name: 'remove' }).click()

        await expect(page).toHaveURL('http://localhost:5173/')
        await expect(page.getByRole('link', { name: 'Blog existente' })).toHaveCount(0)
      })
    })
  })
})