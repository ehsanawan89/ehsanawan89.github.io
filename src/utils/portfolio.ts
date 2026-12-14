import { CoverLetterVariant, ProjectItem, ProjectSector, SECTORS } from '../data/projects';

export type SectorFilter = 'All' | 'Featured' | ProjectSector;

export interface InquiryFormInput {
  name: string;
  email: string;
  engagementType: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: ProjectItem[],
  sector: SectorFilter,
  query: string
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    if (sector === 'Featured' && !project.featured) {
      return false;
    }
    if (sector !== 'All' && sector !== 'Featured' && project.sector !== sector) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = `${project.name} ${project.domain} ${project.sector} ${project.summary ?? ''}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function getSectorCounts(projects: ProjectItem[]): Record<SectorFilter, number> {
  const counts: Record<SectorFilter, number> = {
    All: projects.length,
    Featured: 0,
    'Stores & food': 0,
    'Business & industry': 0,
    'Health & education': 0,
    'Home & local services': 0,
    'Creative, travel & events': 0,
  };

  for (const project of projects) {
    if (project.featured) {
      counts.Featured += 1;
    }
    counts[project.sector] += 1;
  }

  return counts;
}

export function groupProjectsBySector(
  projects: ProjectItem[]
): Array<{ sector: ProjectSector; items: ProjectItem[] }> {
  return SECTORS.map((sector) => ({
    sector,
    items: projects.filter((p) => p.sector === sector),
  })).filter((group) => group.items.length > 0);
}

export function formatCoverLetterText(letter: CoverLetterVariant, dateLabel: string): string {
  return [
    letter.signatureName,
    letter.signatureLocation,
    dateLabel,
    '',
    letter.subjectLine,
    '',
    letter.salutation,
    '',
    letter.opening,
    '',
    ...letter.bodyParagraphs.flatMap((p) => [p, '']),
    letter.closing,
    '',
    'Sincerely,',
    letter.signatureName,
    letter.signatureTitle,
  ].join('\n');
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(input: InquiryFormInput): {
  valid: boolean;
  errors: InquiryValidationErrors;
} {
  const errors: InquiryValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message = 'Please include a short project or role brief (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjyrwjrw';

export interface FormspreePayload {
  name: string;
  email: string;
  _replyto: string;
  _subject: string;
  engagementType: string;
  message: string;
  _gotcha: string;
}

export function buildFormspreePayload(
  input: InquiryFormInput & { gotcha?: string }
): FormspreePayload {
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  return {
    name: trimmedName,
    email: trimmedEmail,
    _replyto: trimmedEmail,
    _subject: `Portfolio Inquiry: ${input.engagementType} — ${trimmedName}`,
    engagementType: input.engagementType,
    message: trimmedMessage,
    _gotcha: input.gotcha ?? '',
  };
}

export function parseFormspreeError(status: number, body: unknown): string {
  if (body && typeof body === 'object') {
    const record = body as {
      error?: unknown;
      errors?: Array<{ field?: unknown; message?: unknown }>;
    };

    if (Array.isArray(record.errors) && record.errors.length > 0) {
      const messages = record.errors
        .map((item) => (typeof item?.message === 'string' ? item.message.trim() : ''))
        .filter(Boolean);
      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    if (typeof record.error === 'string' && record.error.trim()) {
      return record.error.trim();
    }
  }

  if (status === 429) {
    return 'Too many inquiries sent recently. Please wait a moment and try again.';
  }

  return 'Unable to send your inquiry right now. Please try again in a moment.';
}

export function getAdjacentProjects(
  projects: ProjectItem[],
  currentId: string
): { previous: ProjectItem | null; next: ProjectItem | null } {
  if (projects.length <= 1) {
    return { previous: null, next: null };
  }

  const index = projects.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return { previous: null, next: null };
  }

  const previousIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;

  return {
    previous: projects[previousIndex],
    next: projects[nextIndex],
  };
}

export function getProjectDescription(project: ProjectItem): string {
  if (project.summary) {
    return project.summary;
  }

  switch (project.sector) {
    case 'Stores & food':
      return `Live commercial storefront and online ordering build for ${project.name} (${project.domain}).`;
    case 'Business & industry':
      return `Production corporate and B2B service website engineered for ${project.name} (${project.domain}).`;
    case 'Health & education':
      return `Patient and student-focused WordPress web platform built for ${project.name} (${project.domain}).`;
    case 'Home & local services':
      return `Lead-generation and local service booking website built for ${project.name} (${project.domain}).`;
    case 'Creative, travel & events':
      return `Editorial brand showcase and booking website delivered for ${project.name} (${project.domain}).`;
  }
}

