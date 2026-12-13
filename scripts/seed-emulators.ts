/**
 * Seeds the local Firebase emulators (see firebase.emulators.json) with a test user and
 * some week content. Run by `pnpm start:emulators`; talks only to the emulators on 127.0.0.1.
 */
import { DateTime } from 'luxon';

/** Test account for the emulators only; it does not exist in the real Firebase project. */
const TEST_USER = { email: 'test@weekness.test', password: 'weekness-test' };

const PROJECT_ID = 'demo-weekness';
const AUTH_URL = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1';
const FIRESTORE_URL = `http://127.0.0.1:8080/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

const SAMPLE_CONTENT = [
  'Boodschappen doen',
  'Sporten 19:00',
  'Verjaardag oma',
  'Tandarts 10:30',
  'Etentje met vrienden',
  'Klusjes in huis',
  'Uitslapen',
];

async function createTestUser(): Promise<void> {
  const response = await fetch(`${AUTH_URL}/accounts:signUp?key=demo-key`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...TEST_USER, returnSecureToken: true }),
  });
  if (response.ok) return;
  const body = await response.text();
  if (!body.includes('EMAIL_EXISTS')) throw new Error(`Creating test user failed: ${body}`);
}

async function writeDay(date: DateTime, content: string): Promise<void> {
  const id = date.toFormat('yyyy-MM-dd');
  const response = await fetch(`${FIRESTORE_URL}/days/${id}`, {
    method: 'PATCH',
    // "owner" is the emulator's admin token: it bypasses the security rules
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner' },
    body: JSON.stringify({
      fields: {
        id: { stringValue: id },
        year: { integerValue: String(date.weekYear) },
        week: { integerValue: String(date.weekNumber) },
        weekDay: { integerValue: String(date.weekday) },
        content: { stringValue: content },
      },
    }),
  });
  if (!response.ok) throw new Error(`Writing day ${id} failed: ${await response.text()}`);
}

async function seed(): Promise<void> {
  await createTestUser();

  // Last week, this week and next week, leaving some days empty
  const start = DateTime.now().startOf('week').minus({ weeks: 1 });
  let count = 0;
  for (let i = 0; i < 21; i++) {
    if (i % 3 === 2) continue;
    await writeDay(start.plus({ days: i }), SAMPLE_CONTENT[i % SAMPLE_CONTENT.length]);
    count++;
  }

  console.log(`Seeded the emulators with ${TEST_USER.email} and ${count} days.`);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
