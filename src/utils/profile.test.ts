import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  PROFILE_META,
  PROJECTS,
  RESUME_ASSET,
  SKILL_GROUPS,
} from '../data/profileData';
import { countTotalSkills, filterSkillGroups } from './profile';
import { getProjectPath, parseRoute } from './router';
import {
  buildContributionCalendar,
  formatContributionDate,
} from './githubActivity';

test('profile metadata and education match verified ATS resume details', () => {
  assert.equal(PROFILE_META.name, 'Yashwanth A');
  assert.equal(PROFILE_META.roleTitle, 'Software Developer');
  assert.equal(PROFILE_META.location, 'Bengaluru, Karnataka');
  assert.equal(PROFILE_META.education.degree, 'B.E. Computer Science and Engineering');
  assert.equal(
    PROFILE_META.education.college,
    'Bangalore College of Engineering and Technology'
  );
  assert.equal(PROFILE_META.education.affiliation, 'VTU');
  assert.equal(PROFILE_META.education.period, '2023–2027');
  assert.equal(PROFILE_META.education.semester, '7th semester');
  assert.equal(PROFILE_META.education.cgpa, '8.3/10 up to 6th semester');
  assert.equal(PROFILE_META.targetRoles.length, 4);
  assert.equal(RESUME_ASSET.expectedRepoPath, 'public/resume/Yashwanth_A_Resume.pdf');
});

test('certifications match resume without fabricated dates', () => {
  assert.equal(CERTIFICATIONS.length, 3);
  assert.equal(CERTIFICATIONS[0].issuer, 'Qualcomm Academy & Arduino');
  assert.equal(CERTIFICATIONS[0].year, '2026');
  assert.equal(CERTIFICATIONS[1].issuer, 'IBM');
  assert.equal(CERTIFICATIONS[1].year, '2026');
  assert.equal(CERTIFICATIONS[2].issuer, 'Udemy');
  assert.equal(CERTIFICATIONS[2].year, undefined);
});

test('skill provenance separates project stacks from learning items accurately', () => {
  assert.equal(SKILL_GROUPS.length, 5);
  assert.equal(countTotalSkills(SKILL_GROUPS), 29);

  const projectSpecific = filterSkillGroups(SKILL_GROUPS, 'project-specific', '');
  assert.equal(projectSpecific.length, 1);
  assert.deepEqual(
    projectSpecific[0].items.map((item) => [item.name, item.provenance]),
    [
      ['Prisma', 'TrueHire'],
      ['Drizzle ORM', 'FocusFlow'],
      ['Server-Sent Events (SSE)', 'FocusFlow'],
      ['OAuth', 'FocusFlow'],
    ]
  );

  for (const project of PROJECTS) {
    const stackText = project.stack.join(' ').toLowerCase();
    assert.ok(!stackText.includes('spring boot'), `${project.name} must not list Spring Boot`);
    assert.ok(!stackText.includes('mongodb'), `${project.name} must not list MongoDB`);
  }
});

test('client-side router parses homepage and case-study paths accurately', () => {
  assert.deepEqual(parseRoute('/'), { type: 'home' });
  assert.deepEqual(parseRoute('/projects/truehire'), {
    type: 'project',
    slug: 'truehire',
  });
  assert.deepEqual(parseRoute('/projects/focusflow/'), {
    type: 'project',
    slug: 'focusflow',
  });
  assert.deepEqual(parseRoute('/unknown'), { type: 'home' });
  assert.equal(getProjectPath('truehire'), '/projects/truehire');
  assert.equal(getProjectPath('focusflow'), '/projects/focusflow');
});

test('GitHub contribution calendar builder normalizes weeks, totals, and dates', () => {
  const normalized = buildContributionCalendar({
    total: { lastYear: 9 },
    contributions: [
      { date: '2026-01-04', count: 0, level: 0 }, // Sunday
      { date: '2026-01-05', count: 3, level: 2 },
      { date: '2026-01-06', count: 6, level: 4 },
    ],
  });

  assert.equal(normalized.totalLastYear, 9);
  assert.equal(normalized.activeDays, 2);
  assert.equal(normalized.weeks.length, 1);
  assert.equal(normalized.weeks[0].days[0]?.date, '2026-01-04');
  assert.equal(normalized.weeks[0].days[1]?.count, 3);
  assert.equal(normalized.weeks[0].days[2]?.level, 4);
  assert.equal(formatContributionDate('2026-01-05'), 'Jan 5, 2026');
  assert.equal(normalized.dateRangeLabel, 'Jan 4, 2026 – Jan 6, 2026');

  assert.throws(() => buildContributionCalendar({ contributions: [] }));
});
