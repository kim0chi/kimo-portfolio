/** @type {import('next').NextConfig} */
const nextConfig = {
  // app/cv/route.ts reads this file when it re-dates the CV
  outputFileTracingIncludes: { "/cv": ["./assets/cv.pdf"] },
  // the CV's old address, in case it was shared
  async rewrites() {
    return [{ source: "/Benedict%20Gio%20Illustrisimo%20CV.pdf", destination: "/cv" }]
  },
}

export default nextConfig
