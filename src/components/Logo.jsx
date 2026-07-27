/**
 * The Little Lemon wordmark. Drawn inline so it stays crisp at any size and
 * inherits the surrounding colour; the decorative lemon is hidden from
 * assistive technology because the wordmark already carries the name.
 */
const Logo = () => (
  <span className="logo">
    <svg
      className="logo__mark"
      viewBox="0 0 32 40"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="16" cy="24" rx="12" ry="15" fill="#F4CE14" transform="rotate(-20 16 24)" />
      <path
        d="M16 10c2-4 6-6 10-6-1 4-4 7-8 8"
        fill="#495E57"
      />
    </svg>
    <span className="logo__text">LITTLE LEMON</span>
  </span>
);

export default Logo;
