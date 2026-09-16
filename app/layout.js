import "./globals.css";

export const metadata = {
  title: "Sandhiya N — Full-Stack & Python Developer",
  description:
    "Portfolio of Sandhiya N, a Full-Stack and Python Developer building scalable web applications, REST APIs, and AI-powered applications with Python, Django, FastAPI, React, and Node.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
