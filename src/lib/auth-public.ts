function toHttpsOrigin(host?: string) {
  const value = host?.trim();
  if (!value) return undefined;
  return value.startsWith("http") ? value : `https://${value}`;
}

export const trustedOrigins = [
  "http://localhost:3100",
  "http://localhost:3200",
  "http://localhost:3300",
  "http://localhost:3400",
  "http://localhost:3500",
  "http://localhost:3600",
  "http://localhost:3700",
  "http://localhost:3800",
  "http://localhost:8081",
  "https://daviandrade.dev",
  "https://www.daviandrade.dev",
  "https://*.daviandrade.dev",
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  ...(process.env.NEXT_PUBLIC_BETTER_AUTH_TRUSTED_ORIGINS?.split(",") ?? []),
  toHttpsOrigin(process.env.NEXT_PUBLIC_VERCEL_URL),
]
  .map((origin) => origin?.trim())
  .filter((origin): origin is string => Boolean(origin))
  .filter((origin, index, arr) => arr.indexOf(origin) === index);
