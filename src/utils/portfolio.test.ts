import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_PROJECTS,
  COVER_LETTERS,
  DIRECTORY_PROJECTS,
  FEATURED_PROJECTS,
} from '../data/projects';
import {
  buildFormspreePayload,
  filterProjects,
  FORMSPREE_ENDPOINT,
  formatCoverLetterText,
  getAdjacentProjects,
  getProjectDescription,
  getSectorCounts,
  groupProjectsBySector,
  parseFormspreeError,
  validateInquiryForm,
} from './portfolio';

test('portfolio dataset preserves all live projects with unique domains and captured screenshots', () => {
  assert.equal(FEATURED_PROJECTS.length, 6);
  assert.equal(DIRECTORY_PROJECTS.length, 42);
  assert.equal(ALL_PROJECTS.length, 48);

  const uniqueDomains = new Set(ALL_PROJECTS.map((p) => p.domain.toLowerCase()));
  assert.equal(uniqueDomains.size, 48);

  const withScreenshots = ALL_PROJECTS.filter((p) => Boolean(p.screenshotPath));
  assert.ok(withScreenshots.length >= 40);
  assert.ok(FEATURED_PROJECTS.every((p) => Boolean(p.screenshotPath)));
});

test('getSectorCounts matches total and featured project counts', () => {
  const counts = getSectorCounts(ALL_PROJECTS);
  assert.equal(counts.All, 48);
  assert.equal(counts.Featured, 6);
  const sectorSum =
    counts['Stores & food'] +
    counts['Business & industry'] +
    counts['Health & education'] +
    counts['Home & local services'] +
    counts['Creative, travel & events'];
  assert.equal(sectorSum, 48);
});

test('filterProjects filters by sector and search query', () => {
  const featuredOnly = filterProjects(ALL_PROJECTS, 'Featured', '');
  assert.equal(featuredOnly.length, 6);

  const poolMatches = filterProjects(ALL_PROJECTS, 'All', 'pool');
  assert.equal(poolMatches.length, 3);
  assert.ok(poolMatches.some((p) => p.name === 'The Pool Factory'));
  assert.ok(poolMatches.some((p) => p.name === 'Blue Diamond Pools'));
  assert.ok(poolMatches.some((p) => p.name === 'Sharkey Pools'));

  const domainMatch = filterProjects(ALL_PROJECTS, 'All', 'koru-lifestyle.com');
  assert.equal(domainMatch.length, 1);
  assert.equal(domainMatch[0].name, 'Koru Lifestyle');
});

test('groupProjectsBySector returns non-empty sector groups in canonical order', () => {
  const groups = groupProjectsBySector(ALL_PROJECTS);
  assert.equal(groups.length, 5);
  assert.equal(groups[0].sector, 'Stores & food');
  assert.equal(groups[4].sector, 'Creative, travel & events');
});

test('formatCoverLetterText includes subject, salutation, and signature', () => {
  const text = formatCoverLetterText(COVER_LETTERS['team-lead'], 'December 2026');
  assert.ok(text.includes('Ehsan Bashir'));
  assert.ok(text.includes('December 2026'));
  assert.ok(text.includes(COVER_LETTERS['team-lead'].subjectLine));
  assert.ok(text.includes('100 WordPress'));
});

test('validateInquiryForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    engagementType: 'Team Lead Role',
    message: 'Too short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateInquiryForm({
    name: 'Alex Morgan',
    email: 'alex@agency.co',
    engagementType: 'Team Lead Role',
    message: 'Looking for a WordPress Team Lead for our Q1 agency roadmap.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('getAdjacentProjects wraps cleanly across the project catalog', () => {
  const first = getAdjacentProjects(ALL_PROJECTS, ALL_PROJECTS[0].id);
  assert.equal(first.previous?.id, ALL_PROJECTS[ALL_PROJECTS.length - 1].id);
  assert.equal(first.next?.id, ALL_PROJECTS[1].id);

  const missing = getAdjacentProjects(ALL_PROJECTS, 'nonexistent-id');
  assert.equal(missing.previous, null);
  assert.equal(missing.next, null);
});

test('getProjectDescription returns custom summary or honest sector summary', () => {
  assert.equal(
    getProjectDescription(FEATURED_PROJECTS[0]),
    FEATURED_PROJECTS[0].summary
  );
  const directoryDescription = getProjectDescription(DIRECTORY_PROJECTS[0]);
  assert.ok(directoryDescription.includes(DIRECTORY_PROJECTS[0].name));
  assert.ok(directoryDescription.includes(DIRECTORY_PROJECTS[0].domain));
});

test('buildFormspreePayload formats trimmed fields, _replyto, _subject, and honeypot', () => {
  assert.equal(FORMSPREE_ENDPOINT, 'https://formspree.io/f/xjyrwjrw');
  const payload = buildFormspreePayload({
    name: '  Alex Morgan  ',
    email: '  alex@agency.co  ',
    engagementType: 'WordPress Engineering Team Lead Role',
    message: '  Looking for a Team Lead for our WooCommerce platform.  ',
    gotcha: '',
  });

  assert.equal(payload.name, 'Alex Morgan');
  assert.equal(payload.email, 'alex@agency.co');
  assert.equal(payload._replyto, 'alex@agency.co');
  assert.equal(
    payload._subject,
    'Portfolio Inquiry: WordPress Engineering Team Lead Role — Alex Morgan'
  );
  assert.equal(payload.engagementType, 'WordPress Engineering Team Lead Role');
  assert.equal(payload.message, 'Looking for a Team Lead for our WooCommerce platform.');
  assert.equal(payload._gotcha, '');
});

test('parseFormspreeError extracts detailed messages and sensible fallbacks', () => {
  assert.equal(
    parseFormspreeError(422, {
      errors: [{ field: 'email', message: 'should be an email' }],
    }),
    'should be an email'
  );
  assert.equal(
    parseFormspreeError(400, { error: 'Form submission rejected.' }),
    'Form submission rejected.'
  );
  assert.match(parseFormspreeError(429, null), /Too many inquiries/i);
  assert.match(parseFormspreeError(500, null), /Unable to send your inquiry/i);
});
