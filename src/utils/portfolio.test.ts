import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_PROJECTS,
  COVER_LETTERS,
  DIRECTORY_PROJECTS,
  FEATURED_PROJECTS,
} from '../data/projects';
import {
  filterProjects,
  formatCoverLetterText,
  getSectorCounts,
  groupProjectsBySector,
  validateInquiryForm,
} from './portfolio';

test('portfolio dataset preserves all 48 live projects with unique domains', () => {
  assert.equal(FEATURED_PROJECTS.length, 6);
  assert.equal(DIRECTORY_PROJECTS.length, 42);
  assert.equal(ALL_PROJECTS.length, 48);

  const uniqueDomains = new Set(ALL_PROJECTS.map((p) => p.domain.toLowerCase()));
  assert.equal(uniqueDomains.size, 48);
});

test('getSectorCounts matches 48 total and 6 featured projects', () => {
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
