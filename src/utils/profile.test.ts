import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { TECH_STACK } from '../data/profileData';
import {
  filterTechStack,
  getCategoryCounts,
  parseReadmeDocument,
} from './profile';

test('getCategoryCounts totals all 18 technologies accurately', () => {
  const counts = getCategoryCounts(TECH_STACK);
  assert.equal(counts.all, 18);
  assert.equal(counts.frontend, 4);
  assert.equal(counts.backend, 6);
  assert.equal(counts.languages, 3);
  assert.equal(counts.devops, 5);
  assert.equal(
    counts.frontend + counts.backend + counts.languages + counts.devops,
    counts.all
  );
});

test('filterTechStack filters by category and case-insensitive search query', () => {
  const backendOnly = filterTechStack(TECH_STACK, 'backend', '');
  assert.equal(backendOnly.length, 6);
  assert.ok(backendOnly.every((item) => item.category === 'backend'));

  const prismaSearch = filterTechStack(TECH_STACK, 'backend', 'PRISMA');
  assert.equal(prismaSearch.length, 1);
  assert.equal(prismaSearch[0].name, 'Prisma');

  const crossCategoryMiss = filterTechStack(TECH_STACK, 'backend', 'docker');
  assert.equal(crossCategoryMiss.length, 0);

  const allDocker = filterTechStack(TECH_STACK, 'all', 'container');
  assert.equal(allDocker.length, 1);
  assert.equal(allDocker[0].name, 'Docker');
});

test('parseReadmeDocument extracts real sections, focus bullets, and quote from README.md', () => {
  const rawReadme = readFileSync(resolve(process.cwd(), 'README.md'), 'utf-8');
  const summary = parseReadmeDocument(rawReadme);

  assert.ok(summary.lineCount >= 90);
  assert.ok(summary.sectionTitles.includes('About Me'));
  assert.ok(summary.sectionTitles.includes('Current Focus'));
  assert.ok(summary.sectionTitles.includes('Tech Stack'));
  assert.equal(summary.focusBullets.length, 5);
  assert.equal(summary.badgeCount, 21); // 3 socials + 18 tech badges in README.md
  assert.equal(summary.quoteAuthor, 'Fullmetal Alchemist: Brotherhood');
  assert.ok(summary.quoteText?.includes('A lesson without pain is meaningless.'));
});
