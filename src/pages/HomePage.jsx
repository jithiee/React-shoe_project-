import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      {/* Custom CSS for modern touches */}
      <style>{`
        .hero-section {
          background: linear-gradient(135deg, #f5f7ff 0%, #e9eef5 100%);
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .shoe-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          border: none;
          border-radius: 20px;
          overflow: hidden;
        }
        .shoe-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 30px -12px rgba(0,0,0,0.15) !important;
        }
        .category-icon {
          width: 70px;
          height: 70px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          box-shadow: 0 10px 20px -5px rgba(0,0,0,0.05);
          transition: all 0.2s;
        }
        .category-card:hover .category-icon {
          transform: scale(1.05);
          box-shadow: 0 15px 25px -8px rgba(0,0,0,0.1);
        }
        .btn-modern {
          border-radius: 40px;
          padding: 0.5rem 1.8rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        .btn-modern-outline {
          border-radius: 40px;
          padding: 0.5rem 1.8rem;
          font-weight: 500;
          border-width: 2px;
        }
        .testimonial-card {
          background: white;
          border-radius: 24px;
          border: none;
          transition: all 0.2s;
        }
        .newsletter {
          background: linear-gradient(110deg, #1a1a2e 0%, #16213e 100%);
          border-radius: 32px;
        }
        @media (max-width: 768px) {
          .hero-section h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section py-5">
        <div className="container py-4 py-md-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="mb-3">
                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                   Summer Collection 2025
                </span>
              </div>
              <h1 className="display-4 fw-bold mb-3" style={{ letterSpacing: '-0.02em' }}>
                Step Into <span className="text-primary">Modern</span> Style
              </h1>
              <p className="lead text-secondary mb-4">
                Discover the perfect blend of comfort, durability, and trendsetting design. 
                From urban streets to mountain trails – we've got your every step covered.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-primary btn-modern shadow-sm">
                  Shop Now → 
                </Link>
                <button className="btn btn-outline-secondary btn-modern-outline">
                  Watch Lookbook
                </button>
              </div>
              <div className="row mt-5 pt-2 g-4">
                <div className="col-4">
                  <h3 className="fw-bold mb-0">200+</h3>
                  <p className="text-muted small">Styles</p>
                </div>
                <div className="col-4">
                  <h3 className="fw-bold mb-0">15k+</h3>
                  <p className="text-muted small">Happy Feet</p>
                </div>
                <div className="col-4">
                  <h3 className="fw-bold mb-0">Free Ship</h3>
                  <p className="text-muted small">Worldwide</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://images.pexels.com/photos/4252986/pexels-photo-4252986.jpeg" 
                alt="Hero Shoe"
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill mb-2">
              Editors Pick
            </span>
            <h2 className="display-6 fw-bold">Bestselling Sneakers</h2>
            <p className="text-muted w-75 mx-auto">Engineered for all-day comfort and head-turning style</p>
          </div>

          <div className="row g-4">
            {/* Product Card 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="card shoe-card shadow-sm h-100">
                <img 
                  src="https://images.pexels.com/photos/4252993/pexels-photo-4252993.jpeg" 
                  className="card-img-top" 
                  alt="Air Max Fusion"
                  style={{ background: '#f8f9fa', padding: '1rem' }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title fw-bold">Air Max Fusion</h5>
                      <p className="text-muted small">Men's Running</p>
                    </div>
                    <span className="badge bg-warning text-dark">🔥 Trend</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="h5 mb-0 fw-bold">$129</span>
                    <Link to="/products" className="btn btn-sm btn-outline-dark rounded-pill">
                      Buy Now →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="card shoe-card shadow-sm h-100">
                <img 
                  src="https://images.pexels.com/photos/5730516/pexels-photo-5730516.jpeg" 
                  className="card-img-top" 
                  alt="Trail Runner Pro"
                  style={{ background: '#f8f9fa', padding: '1rem' }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title fw-bold">Trail Runner Pro</h5>
                      <p className="text-muted small">All-Terrain</p>
                    </div>
                    <span className="badge bg-success text-white">-20%</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                      <span className="h5 mb-0 fw-bold">$149</span>
                      <small className="text-muted text-decoration-line-through ms-2">$189</small>
                    </div>
                    <Link to="/products" className="btn btn-sm btn-outline-dark rounded-pill">
                      Buy Now →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="card shoe-card shadow-sm h-100">
                <img 
                  src="https://images.pexels.com/photos/8859079/pexels-photo-8859079.jpeg" 
                  className="card-img-top" 
                  alt="Urban Casual"
                  style={{ background: '#f8f9fa', padding: '1rem' }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title fw-bold">Urban Casual</h5>
                      <p className="text-muted small">Lifestyle</p>
                    </div>
                    <span className="badge bg-info text-dark">New</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="h5 mb-0 fw-bold">$99</span>
                    <Link to="/products" className="btn btn-sm btn-outline-dark rounded-pill">
                      Buy Now →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="card shoe-card shadow-sm h-100">
                <img 
                  src="https://images.pexels.com/photos/10339353/pexels-photo-10339353.jpeg" 
                  className="card-img-top" 
                  alt="Apex Elite"
                  style={{ background: '#f8f9fa', padding: '1rem' }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title fw-bold">Apex Elite</h5>
                      <p className="text-muted small">Limited Edition</p>
                    </div>
                    <span className="badge bg-danger text-white">⭐ Bestseller</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="h5 mb-0 fw-bold">$179</span>
                    <Link to="/products" className="btn btn-sm btn-outline-dark rounded-pill">
                      Buy Now →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="btn btn-primary btn-modern px-4">
              View All Collection →
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold">Shop by Category</h2>
            <p className="text-muted">Find exactly what you're looking for</p>
          </div>
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <Link to="/products" className="text-decoration-none">
                <div className="category-card p-3 rounded-4 bg-white shadow-sm h-100 transition">
                  <div className="category-icon mx-auto">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <path d="M12 4v16M4 12h16" stroke="currentColor"/>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Men</h5>
                  <small className="text-muted">140+ styles</small>
                </div>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/products" className="text-decoration-none">
                <div className="category-card p-3 rounded-4 bg-white shadow-sm h-100">
                  <div className="category-icon mx-auto">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10" stroke="currentColor"/>
                      <path d="M12 8v4l3 3" stroke="currentColor"/>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Women</h5>
                  <small className="text-muted">200+ styles</small>
                </div>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/products" className="text-decoration-none">
                <div className="category-card p-3 rounded-4 bg-white shadow-sm h-100">
                  <div className="category-icon mx-auto">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2v4M4 12H2M22 12h-2M5 5l2 2M19 5l-2 2" stroke="currentColor"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor"/>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Kids</h5>
                  <small className="text-muted">85+ styles</small>
                </div>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/products" className="text-decoration-none">
                <div className="category-card p-3 rounded-4 bg-white shadow-sm h-100">
                  <div className="category-icon mx-auto">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor"/>
                      <path d="M8 10h8M8 14h4" stroke="currentColor"/>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Accessories</h5>
                  <small className="text-muted">50+ items</small>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Limited Banner */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center bg-dark text-white rounded-4 p-4 p-lg-5 shadow-lg" style={{ background: 'linear-gradient(105deg, #0B1120 0%, #111827 100%)' }}>
            <div className="col-lg-7 mb-4 mb-lg-0">
              <span className="badge bg-warning text-dark mb-2 px-3 py-2 rounded-pill">⚡ Limited Drop</span>
              <h2 className="display-5 fw-bold">Early Access: Future Tech Sneakers</h2>
              <p className="lead opacity-75">Self-lacing, adaptive fit, and sustainable materials. Only 500 pairs worldwide.</p>
              <Link to="/products" className="btn btn-light btn-modern mt-2">
                Reserve Yours →
              </Link>
            </div>
            <div className="col-lg-5 text-center">
              <img 
                src="https://images.pexels.com/photos/4252937/pexels-photo-4252937.jpeg" 
                alt="Limited sneaker" 
                className="img-fluid rounded-3"
                style={{ maxHeight: '200px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold">What Our Customers Say</h2>
            <p className="text-muted">Join thousands of happy feet</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="testimonial-card p-4 shadow-sm h-100">
                <div className="d-flex gap-2 mb-3 text-warning">
                  {"★".repeat(5)}
                </div>
                <p className="mb-3">"Best sneakers I've ever owned. The cushioning is out of this world, and they look amazing with jeans or joggers."</p>
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-secondary rounded-circle" style={{ width: '40px', height: '40px' }}></div>
                  <div>
                    <strong>Michael Chen</strong>
                    <div className="small text-muted">Verified Buyer</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial-card p-4 shadow-sm h-100">
                <div className="d-flex gap-2 mb-3 text-warning">
                  {"★".repeat(5)}
                </div>
                <p className="mb-3">"Super fast shipping and the quality exceeded my expectations. Will definitely buy again from this store."</p>
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-secondary rounded-circle" style={{ width: '40px', height: '40px' }}></div>
                  <div>
                    <strong>Jessica Lee</strong>
                    <div className="small text-muted">2 weeks ago</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial-card p-4 shadow-sm h-100">
                <div className="d-flex gap-2 mb-3 text-warning">
                  {"★".repeat(5)}
                </div>
                <p className="mb-3">"The Trail Runner Pro is a game changer. Grippy, comfortable, and durable. Highly recommend for hiking."</p>
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-secondary rounded-circle" style={{ width: '40px', height: '40px' }}></div>
                  <div>
                    <strong>David Okafor</strong>
                    <div className="small text-muted">Top reviewer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-5">
        <div className="container">
          <div className="newsletter p-5 text-white">
            <div className="row justify-content-center text-center">
              <div className="col-lg-8">
                <h3 className="fw-bold mb-2">Never Miss a Drop</h3>
                <p className="mb-4 opacity-75">Subscribe for early access, exclusive offers, and new arrivals.</p>
                <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
                  <input type="email" className="form-control form-control-lg rounded-pill px-4" placeholder="Your email address" style={{ maxWidth: '300px', background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white' }} />
                  <button className="btn btn-light btn-modern px-4 fw-semibold">Subscribe →</button>
                </div>
                <p className="small mt-3 opacity-50">No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}