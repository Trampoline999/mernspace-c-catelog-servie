import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import config from "config";

const getConfigValue = (key, fallback) => {
  return config.has(key) ? config.get(key) : fallback;
};

export class S3Storage {
  constructor() {
    this.client = new S3Client({
      region: getConfigValue("s3.region", process.env.AWS_REGION),
      credentials: {
        accessKeyId: getConfigValue("s3.accessKeyId", process.env.AWS_ACCESS_KEY_ID ?? ""),
        secretAccessKey: getConfigValue("s3.secretAccessKey", process.env.AWS_SECRET_ACCESS_KEY ?? ""),
      },
    });
  }

  async upload({ filename, fileData, contentType }) {
    const bucket = getConfigValue("s3.bucket", process.env.S3_BUCKET);

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: filename,
      Body: fileData,
      ContentType: contentType,
    });

    await this.client.send(command);
    return this.getObjectUri(filename);
  }

  async delete(filename) {
    const bucket = getConfigValue("s3.bucket", process.env.S3_BUCKET);

    const command = new DeleteObjectCommand({
      Bucket: bucket,
      Key: filename,
    });

    return await this.client.send(command);
  }

  getObjectUri(filename) {
    const bucket = getConfigValue("s3.bucket", process.env.S3_BUCKET);
    const region = getConfigValue("s3.region", process.env.AWS_REGION);

    if (typeof bucket === "string" && typeof region === "string") {
      return `https://${bucket}.s3.${region}.amazonaws.com/${filename}`;
    }

    return filename;
  }
}
