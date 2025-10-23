class BoardPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username, [autocomplete="username"]');
    this.passwordInput = page.locator('#password, [autocomplete="current-password"]');
    this.signInButton = page.locator('button[type="submit"]');
  }

  async goto() {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.page.waitForSelector('text=/Web Application|Mobile Application|Board/').catch(() => {});
  }

  async openProject(projectName) {
    const projectButton = this.page.locator('button', {
      has: this.page.locator('h2', { hasText: projectName })
    });

    await projectButton.click();
    await this.page.locator('h1', { hasText: projectName }).waitFor();
  }

  async findCardInColumn(columnName, cardTitle) {
    const column = this.page.locator('.bg-gray-50.rounded-lg', {
      has: this.page.locator('h2', { hasText: columnName })
    });

    const card = column.locator('.bg-white.rounded-lg', {
      has: this.page.locator('h3.font-medium', { hasText: cardTitle })
    });

    return card;
  }

  async getCardTags(cardLocator) {
    const tags = await cardLocator.locator('span.rounded-full').allTextContents();
    return tags.map(t => t.trim()).filter(Boolean);
  }
}

module.exports = { BoardPage };
