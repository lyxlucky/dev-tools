const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const REVERSE_ENTITIES: Record<string, string> = Object.fromEntries(
  Object.entries(ENTITIES).map(([key, value]) => [value, key]),
);

export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (char) => ENTITIES[char]);
}

export function unescapeHtml(input: string): string {
  return input.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => REVERSE_ENTITIES[entity] ?? entity);
}

export const HTML_SAMPLE = `<button class="primary" data-id="42">Save & continue</button>`;
