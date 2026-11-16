export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Northstar Studio</p>
        <div className="footer-links">
          <a href="mailto:hello@northstar.studio">Email</a>
          <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/" rel="noreferrer" target="_blank">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
