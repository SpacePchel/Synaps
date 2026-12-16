/// <reference types="vite/client" />

// Filenames match persistent profile IDs, independently of list order or filters.
const portraits = import.meta.glob<string>('./portraits/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});

export function demoAvatar(userId: string) {
  const src = portraits[`./portraits/${userId}.jpg`];
  if (!src) throw new Error(`Missing demo portrait for user ${userId}`);
  return src;
}
