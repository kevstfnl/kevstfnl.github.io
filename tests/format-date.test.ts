import assert from 'node:assert/strict';
import test from 'node:test';
import { formatEditorialDate } from '../src/lib/content/format-date.ts';

test('les dates éditoriales passent minuit dans le fuseau français, en hiver et en été', () => {
	assert.equal(formatEditorialDate(new Date('2026-01-01T22:30:00Z')), '1 janvier 2026');
	assert.equal(formatEditorialDate(new Date('2026-01-01T23:30:00Z')), '2 janvier 2026');
	assert.equal(formatEditorialDate(new Date('2026-07-01T21:30:00Z')), '1 juillet 2026');
	assert.equal(formatEditorialDate(new Date('2026-07-01T22:30:00Z')), '2 juillet 2026');
});
