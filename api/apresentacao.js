import { processPresentation } from "../server/presentation.mjs";

export default {
  fetch(request) {
    return processPresentation({
      method: request.method,
      storage: "blob",
      body: request.body,
      ip: request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "unknown",
    });
  },
};
