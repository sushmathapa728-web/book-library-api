import { Selector } from 'testcafe';

fixture `Book Library UI Test`
  .page `http://localhost:3000/books`;

test('Books are displayed on screen', async t => {
  const cards = Selector('.card');

  await t
    .expect(cards.count).gt(0);
});