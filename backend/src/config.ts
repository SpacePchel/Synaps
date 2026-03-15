export const config = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || "",
  databaseUrl: process.env.DATABASE_URL || "",
  s3: {
    endpoint: process.env.S3_ENDPOINT || "",
    region: process.env.S3_REGION || "",
    bucket: process.env.S3_BUCKET || "",
    accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
    publicBaseUrl: process.env.S3_PUBLIC_BASE_URL || ""
  }
};

export function assertConfig() {
  const missing: string[] = [];
  if (!config.jwtSecret) missing.push("JWT_SECRET");
  if (!config.databaseUrl) missing.push("DATABASE_URL");
  if (!config.s3.endpoint) missing.push("S3_ENDPOINT");
  if (!config.s3.region) missing.push("S3_REGION");
  if (!config.s3.bucket) missing.push("S3_BUCKET");
  if (!config.s3.accessKeyId) missing.push("S3_ACCESS_KEY_ID");
  if (!config.s3.secretAccessKey) missing.push("S3_SECRET_ACCESS_KEY");
  if (!config.s3.publicBaseUrl) missing.push("S3_PUBLIC_BASE_URL");

  if (missing.length > 0) {
    throw new Error(`Missing env vars: ${missing.join(", ")}`);
  }
}
