import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUri,
  filterProjects,
  filterSkills,
  normalizePathname,
  resolvePageId,
  validateContactForm,
} from './portfolioLogic';
import { PROJECTS_DATA, SKILLS_DATA } from '../data/portfolioData';

test('normalizePathname handles root, html aliases, and trailing slashes', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/index.html'), '/');
  assert.equal(normalizePathname('/about.html'), '/about');
  assert.equal(normalizePathname('/projects/'), '/projects');
  assert.equal(normalizePathname('/Contact?ref=nav'), '/contact');
});

test('resolvePageId maps valid routes, project detail routes, and returns not-found for unknown routes', () => {
  assert.equal(resolvePageId('/'), 'home');
  assert.equal(resolvePageId('/education'), 'education');
  assert.equal(resolvePageId('/achievements.html'), 'achievements');
  assert.equal(resolvePageId('/projects/smart-forest-fire-early-detection'), 'project-detail');
  assert.equal(resolvePageId('/unknown-route'), 'not-found');
});

test('validateContactForm rejects empty or invalid inputs with clear error messages', () => {
  const emptyResult = validateContactForm({
    name: ' ',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);
});

test('validateContactForm accepts valid trimmed input and builds mailto URI', () => {
  const validResult = validateContactForm({
    name: '  Ananya Rao  ',
    email: 'ananya@example.com',
    subject: 'Embedded Systems Internship Inquiry',
    message: 'Hello Ragunath, I reviewed your ESP32 sensor projects and would like to connect.',
  });

  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
  assert.equal(validResult.sanitized.name, 'Ananya Rao');

  const mailto = buildMailtoUri('ragunathmlx@gmail.com', validResult.sanitized);
  assert.ok(mailto.startsWith('mailto:ragunathmlx@gmail.com?'));
  assert.ok(mailto.includes('subject=Embedded%20Systems%20Internship%20Inquiry'));
  assert.ok(mailto.includes('Ananya%20Rao'));
});

test('filterProjects and filterSkills return accurate subsets', () => {
  assert.equal(filterProjects(PROJECTS_DATA, 'All').length, 3);
  assert.equal(filterProjects(PROJECTS_DATA, 'Automation').length, 1);
  assert.equal(filterProjects(PROJECTS_DATA, 'IoT and Embedded Systems').length, 1);
  assert.equal(filterSkills(SKILLS_DATA, 'Programming').length, 5);
  assert.equal(filterSkills(SKILLS_DATA, 'Technical Domains').length, 5);
});
