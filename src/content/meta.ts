const descriptions = new Map<string, string>();
const titles = new Map<string, string>();
const problems: string[] = [];

export function assertMeta(path: string, title: string, description: string) {
  const titleKey = title.trim().toLowerCase();
  const descKey = description.trim().toLowerCase();
  const titleOwner = titles.get(titleKey);
  if (titleOwner) {
    problems.push(`Duplicate title for ${path} and ${titleOwner}: ${title}`);
  }
  const descOwner = descriptions.get(descKey);
  if (descOwner) {
    problems.push(`Duplicate description for ${path} and ${descOwner}: ${description}`);
  }
  if (description.trim().length < 90 || description.trim().length > 200) {
    problems.push(
      `Description length ${description.trim().length} for ${path}: ${description}`,
    );
  }
  if (title.trim().length < 12 || title.trim().length > 68) {
    problems.push(`Title length ${title.trim().length} for ${path}: ${title}`);
  }
  titles.set(titleKey, path);
  descriptions.set(descKey, path);
}

export function metaProblems(): string[] {
  return problems;
}
