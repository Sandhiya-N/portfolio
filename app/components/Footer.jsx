export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <span>© {year} Sandhiya N. Built with Next.js.</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
