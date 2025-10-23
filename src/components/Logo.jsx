function Logo() {
  return (
    <svg width="200" height="80" viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="80" rx="10" fill="url(#logoGradient)"/>
      <text x="100" y="45" fontFamily="Arial, sans-serif" fontSize="32" fontWeight="bold" fill="white" textAnchor="middle">
        VITA
      </text>
      <text x="100" y="65" fontFamily="Arial, sans-serif" fontSize="12" fill="#e0e7ff" textAnchor="middle">
        HEALTH INSURANCE
      </text>
    </svg>
  );
}

export default Logo;
