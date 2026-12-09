import type { SkillGroup, SkillGroupId } from '../data/profileData';

export function filterSkillGroups(
  groups: readonly SkillGroup[],
  activeGroup: 'all' | SkillGroupId,
  query: string
): SkillGroup[] {
  const normalizedQuery = query.trim().toLowerCase();

  return groups
    .filter((group) => activeGroup === 'all' || group.id === activeGroup)
    .map((group) => {
      if (!normalizedQuery) {
        return group;
      }

      const groupMatches =
        group.title.toLowerCase().includes(normalizedQuery) ||
        group.subtitle.toLowerCase().includes(normalizedQuery);

      const matchingItems = groupMatches
        ? group.items
        : group.items.filter(
            (item) =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              (item.provenance?.toLowerCase().includes(normalizedQuery) ?? false)
          );

      return {
        ...group,
        items: matchingItems,
      };
    })
    .filter((group) => group.items.length > 0);
}

export function countTotalSkills(groups: readonly SkillGroup[]): number {
  return groups.reduce((total, group) => total + group.items.length, 0);
}
