import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, footerText, footerLink, children }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <p className="badge">Smart Task & Notes</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
        <p className="auth-footer">
          {footerText} <Link to={footerLink.to}>{footerLink.label}</Link>
        </p>
      </div>
    </div>
  );
}

export default AuthLayout;
