import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <>
  
    <div className="col-md-4 col-sm-6 mb-4">
      
      <div className="flip-card">

        <div className="flip-card-inner">
          

          {/* FRONT */}
          <div className="flip-card-front card shadow-sm border-0">
            
            <img
              src={product.image}
              className="card-img-top"
              alt={product.name}
            />
            <div className="card-body text-center">
              <h5>{product.name}</h5>
              <p className="text-muted small">{product.category}</p>
              <h6 className="text-primary fw-bold">
                ₹{product.price}
              </h6>
            </div>
          </div>
  
  
          {/* BACK */}
          <div className="flip-card-back card shadow-sm border-0 d-flex flex-column justify-content-center align-items-center text-center p-3">
            
            <h5 className="mb-2">{product.name}</h5>
            <p className="text-muted small mb-3">
              {product.description}
            </p>

            <button
              onClick={() => dispatch(addToCart(product))}
              className="btn btn-primary"
              style={{disabled:true}}
            >
              Add to Cart
            </button>

          </div>

        </div>
      </div>

      {/* CSS */}
      <style>{`
        .flip-card {
          perspective: 1000px;
        }

        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 320px;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .flip-card:hover .flip-card-inner {
          transform: rotateY(180deg);
        }

        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 10px;
          overflow: hidden;
        }

        .flip-card-front img {
          height: 200px;
          object-fit: cover;
        }

        .flip-card-back {
          transform: rotateY(180deg);
          background: #fff;
        }
      `}</style>
    </div>
      </>
  );
}

export default ProductCard;