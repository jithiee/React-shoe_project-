import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartCount = useSelector((s) => s.cart.items.length);

  return (
    <>
      {/* Custom styles for modern navbar effects */}
      <style>{`
        .glass-navbar {
          background: rgba(10, 10, 20, 0.82) !important;
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
          padding-top: 0.75rem;
          padding-bottom: 0.75rem;
        }
        .glass-navbar .navbar-brand {
          font-size: 1.6rem;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #fff, #a0a0c0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent !important;
          transition: transform 0.2s ease;
        }
        .glass-navbar .navbar-brand:hover {
          transform: scale(1.02);
        }
        .glass-navbar .nav-link {
          position: relative;
          font-weight: 500;
          padding: 0.5rem 0.75rem !important;
          border-radius: 12px;
          transition: all 0.2s ease;
          color: rgba(255, 255, 255, 0.85) !important;
        }
        .glass-navbar .nav-link:hover {
          color: white !important;
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-1px);
        }
        .glass-navbar .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #ffffff, #8a8aff);
          border-radius: 2px;
          transition: all 0.25s ease;
          transform: translateX(-50%);
        }
        .glass-navbar .nav-link:hover::after {
          width: 70%;
        }
        .search-input-modern {
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(255, 255, 255, 0.15) !important;
          border-radius: 40px !important;
          color: white !important;
          padding: 0.45rem 1rem !important;
          transition: all 0.2s ease;
          width: 220px;
        }
        .search-input-modern:focus {
          background: rgba(255, 255, 255, 0.15) !important;
          border-color: rgba(255, 255, 255, 0.4) !important;
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
          outline: none;
        }
        .search-input-modern::placeholder {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
        }
        .btn-search-modern {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          border-radius: 40px;
          color: white;
          margin-left: 8px;
          transition: all 0.2s;
          width: 38px;
          height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .btn-search-modern:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: scale(1.02);
        }
        .cart-badge {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          font-size: 0.7rem;
          padding: 0.25rem 0.6rem;
          border-radius: 40px;
          font-weight: 600;
          margin-left: 6px;
          transition: transform 0.15s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        .nav-link:hover .cart-badge {
          transform: scale(1.05);
        }
        .navbar-toggler-custom {
          border: 1px solid rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.05);
          padding: 0.5rem 0.7rem;
          border-radius: 12px;
        }
        .navbar-toggler-custom:focus {
          box-shadow: 0 0 0 2px rgba(255,255,255,0.2);
          outline: none;
        }
        @media (max-width: 992px) {
          .glass-navbar .nav-link::after {
            display: none;
          }
          .search-input-modern {
            width: 100%;
          }
        }
      `}</style>

      <nav className="navbar navbar-expand-lg glass-navbar sticky-top">
        <div className="container px-2 px-lg-3">
          {/* Brand with icon */}
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-gem" viewBox="0 0 16 16" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>
              <path d="M3.1.7a.5.5 0 0 1 .4-.2h9a.5.5 0 0 1 .4.2l2.976 3.974c.149.185.156.45.01.637L8.4 15.3a.5.5 0 0 1-.8 0L.1 5.3a.5.5 0 0 1 0-.6zM3.9 1 1.4 4.5h4.5L6.5 1zm4.5 0L8.5 1v3.5h4.5L11.6 1zM8.5 6v8.5l6.5-8.5zm-1 0H1.6l6.5 8.5zm0-1V1H6.5L3.9 5z"/>
            </svg>
            <span>Void</span>
          </Link>

          {/* Mobile toggler */}
          <button
            className="navbar-toggler navbar-toggler-custom"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#modernNavbarContent"
            aria-controls="modernNavbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible content */}
          <div className="collapse navbar-collapse" id="modernNavbarContent">
            <div className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2 gap-1 mt-2 mt-lg-0">
              <Link className="nav-link d-flex align-items-center gap-1" to="/">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-house-door" viewBox="0 0 16 16">
                  <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM2.5 14V7.707l5.5-5.5 5.5 5.5V14H10v-4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v4z"/>
                </svg>
                Home
              </Link>
              
              <Link className="nav-link d-flex align-items-center gap-1" to="/products">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-grid-3x3-gap" viewBox="0 0 16 16">
                  <path d="M4 2v2H2V2zm1 1v2h2V3zm3 0v2h2V3zm3 0v2h2V3zM2 7v2h2V7zm3 0v2h2V7zm3 0v2h2V7zm3 0v2h2V7zM2 12v2h2v-2zm3 0v2h2v-2zm3 0v2h2v-2zm3 0v2h2v-2z"/>
                </svg>
                Products
              </Link>

              <Link className="nav-link d-flex align-items-center gap-1 position-relative" to="/cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-bag" viewBox="0 0 16 16">
                  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>
                </svg>
                Cart
                <span className="cart-badge">{cartCount}</span>
              </Link>
            </div>

          
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;