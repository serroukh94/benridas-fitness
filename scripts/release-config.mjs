export function releaseIssues(config) {
  const issues = [];
  for (const key of ['siteUrl', 'publisherName', 'publisherAddress', 'hostingName']) {
    if (typeof config[key] !== 'string' || !config[key].trim()) issues.push(key);
  }

  if (typeof config.siteUrl === 'string' && config.siteUrl.trim()) {
    try {
      const url = new URL(config.siteUrl);
      if (url.protocol !== 'https:') issues.push('siteUrl doit utiliser HTTPS');
      if (url.username || url.password) issues.push('siteUrl ne doit pas contenir d’identifiants');
      if (url.pathname !== '/' || url.search || url.hash) {
        issues.push('siteUrl doit désigner la racine du domaine, sans paramètres ni fragment');
      }
    } catch {
      issues.push('siteUrl doit être une URL valide');
    }
  }

  if (config.legalPagesReviewed !== true) {
    issues.push('Informations légales et confidentialité à finaliser pour l’hébergement choisi');
  }
  if (config.publicationApproved !== true) issues.push('Version à approuver avant publication');
  return issues;
}

export function releaseIssueMessage(issues) {
  return 'Publication publique non préparée :\n- ' + issues.join('\n- ');
}
