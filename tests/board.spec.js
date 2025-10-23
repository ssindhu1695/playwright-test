const { test, expect } = require('@playwright/test');
const { BoardPage } = require('../pages/boardPage');
const testData = require('./data/testCases.json');

const CREDENTIALS = { username: 'admin', password: 'password123' };

for (const tc of testData.cases) {
  test.describe(`Case ${tc.id} - ${tc.project} - ${tc.task}`, () => {
    test(tc.task, async ({ page }) => {
      const board = new BoardPage(page);
      await board.goto();
      await board.login(CREDENTIALS.username, CREDENTIALS.password);
      await board.openProject(tc.project);

      const card = await board.findCardInColumn(tc.column, tc.task);
      await expect(card).toBeVisible({ timeout: 5000 });

      const tags = await board.getCardTags(card);
      for (const expectedTag of tc.tags) {
        expect(tags).toContain(expectedTag);
      }
    });
  });
}
