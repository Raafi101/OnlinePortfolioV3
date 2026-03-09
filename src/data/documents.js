import { profile } from './profile';

function readEnvUrl(key) {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

function buildRequestMailto(documentName) {
  const subject = encodeURIComponent(`Request for ${documentName}`);
  const body = encodeURIComponent(
    `Hi Raafi,\n\nI reviewed your portfolio and would like access to your ${documentName.toLowerCase()}.\n\nThanks,`
  );
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

function createDocumentConfig(documentName, secureUrl) {
  const hasSecureLink = secureUrl.length > 0;

  return {
    hasSecureLink,
    href: hasSecureLink ? secureUrl : buildRequestMailto(documentName),
    target: hasSecureLink ? '_blank' : undefined,
    rel: hasSecureLink ? 'noopener noreferrer' : undefined,
    openLabel: hasSecureLink ? `Open ${documentName}` : `Request ${documentName}`,
    navLabel: hasSecureLink ? `${documentName} PDF` : `Request ${documentName}`
  };
}

export const resumeDocument = createDocumentConfig('Resume', readEnvUrl('VITE_SECURE_RESUME_URL'));
export const transcriptDocument = createDocumentConfig(
  'Transcript',
  readEnvUrl('VITE_SECURE_TRANSCRIPT_URL')
);

const secureDocumentCount = [resumeDocument, transcriptDocument].filter((doc) => doc.hasSecureLink).length;

export const documentsSecurityMessage =
  secureDocumentCount === 2
    ? 'Open the latest files through secure links.'
    : secureDocumentCount === 1
      ? 'One file is available via secure link, and the other is shared on request.'
      : 'Documents are shared on request to keep access controlled.';
