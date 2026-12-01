// Group display evidence only; never change registry attestations.
export function groupAttestations(attestations = {}) {
  const categories = [
    ["Earliest documented occurrence", attestations.earliestDocumented],
    ["Earliest substantive formulation", attestations.earliestSubstantive],
    ["Earliest verifiable publication", attestations.earliestVerifiable],
  ];
  const groups = new Map();
  for (const [label, source] of categories) {
    if (!source?.title) continue;
    const key = JSON.stringify([source.date || "", source.url || "", source.title]);
    if (!groups.has(key)) groups.set(key, { date: source.date, url: source.url, title: source.title, roles: [], details: [] });
    const group = groups.get(key);
    group.roles.push(label);
    if (source.detail) {
      let detail = group.details.find((item) => item.text === source.detail);
      if (!detail) {
        detail = { text: source.detail, roles: [] };
        group.details.push(detail);
      }
      detail.roles.push(label);
    }
  }
  return [...groups.values()];
}
