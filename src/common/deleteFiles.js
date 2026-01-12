import { unlink } from "fs/promises";
import path from "path";

const baseDir = path.resolve("uploads");
// delete file that are uploaded in directory without validating payload
export async function deleteFiles(fileUrls) {
  for (const fileUrl of fileUrls) {
    try {
      const parsedUrl = new URL(fileUrl);
      const relativePath = parsedUrl.pathname.replace(/^\/uploads\//, "");
      const fullPath = path.join(baseDir, relativePath);

      await unlink(fullPath);
      //   console.log(`File Are Deleted Due TO Validation Faild : ${fullPath}`);
    } catch (err) {
      console.error(`❌ Failed to delete ${fileUrl}: ${err.message}`);
    }
  }
}
