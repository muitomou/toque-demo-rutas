// Rutas SpA mark: a yellow tile with a route that bends and ends in an arrow. Own shape, own colours.
export function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="30" rx="8" fill="#F2B705" />
      <circle cx="8" cy="21.5" r="2.3" fill="#111111" />
      <path d="M8 21.5h6.5a4 4 0 0 0 4-4v-3" fill="none" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M13.5 12.5 18.5 7l5 5.5" fill="none" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
