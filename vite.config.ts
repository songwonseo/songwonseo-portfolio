import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Actions(Pages 배포) 빌드에서만 저장소 하위 경로를 사용한다.
// Vercel·로컬 개발은 루트(/) 기준.
const isGithubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  plugins: [react()],
  base: isGithubPages ? "/songwonseo-portfolio/" : "/",
});
