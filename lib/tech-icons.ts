const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

/**
 * `invert` flips a black/monochrome icon in dark mode. `"hue"` also rotates
 * the hue 180°, so a dark coloured icon turns light while keeping its colour.
 */
type TechIcon = { icon: string; invert?: boolean | "hue" };

export const techIcons: Record<string, TechIcon> = {
  TypeScript:  { icon: `${CDN}/typescript/typescript-original.svg` },
  Python:      { icon: `${CDN}/python/python-original.svg` },
  JavaScript:  { icon: `${CDN}/javascript/javascript-original.svg` },
  NestJS:      { icon: `${CDN}/nestjs/nestjs-original.svg` },
  "Node.js":   { icon: `${CDN}/nodejs/nodejs-original.svg` },
  FastAPI:     { icon: `${CDN}/fastapi/fastapi-original.svg` },
  Flask:       { icon: `${CDN}/flask/flask-original.svg`, invert: true },
  PostgreSQL:  { icon: `${CDN}/postgresql/postgresql-original.svg` },
  MongoDB:     { icon: `${CDN}/mongodb/mongodb-original.svg` },
  Docker:      { icon: `${CDN}/docker/docker-original.svg` },
  "Google Cloud": { icon: `${CDN}/googlecloud/googlecloud-original.svg` },
  MySQL:       { icon: `${CDN}/mysql/mysql-original.svg`, invert: "hue" },
  Redis:       { icon: `${CDN}/redis/redis-original.svg` },
  React:       { icon: `${CDN}/react/react-original.svg` },
  Angular:     { icon: `${CDN}/angular/angular-original.svg` },
  AWS:         { icon: `${CDN}/amazonwebservices/amazonwebservices-plain.svg` },
  "scikit-learn": { icon: `${CDN}/scikitlearn/scikitlearn-original.svg` },
  Azure:       { icon: `${CDN}/azure/azure-original.svg` },
  Kubernetes:  { icon: `${CDN}/kubernetes/kubernetes-original.svg` },
  Prisma:      { icon: `${CDN}/prisma/prisma-original.svg`, invert: true },
  Terraform:   { icon: `${CDN}/terraform/terraform-original.svg` },
  OpenTelemetry: { icon: `${CDN}/opentelemetry/opentelemetry-original.svg` },
  Vitest:      { icon: `${CDN}/vitest/vitest-original.svg` },
};

/** Dark-mode filter classes for a tech icon, as listed literally for Tailwind. */
export function techIconDarkClass(tech: TechIcon): string {
  if (tech.invert === "hue") return " dark:invert dark:hue-rotate-180";
  if (tech.invert) return " dark:invert";
  return "";
}
