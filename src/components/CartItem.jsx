// CartItem.jsx
import { useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeFromCart } from "../slices/cart/cartSlice";
import { Button, ButtonGroup, Card, Col, Row } from "react-bootstrap";

function CartItem({ item }) {
  const dispatch = useDispatch();
  const subtotal = item.price * item.qty;

  return (
    <Card className="mb-3 shadow-sm">
      <Row className="g-0 align-items-center">
        {/* Image column */}
        <Col xs={4} md={3} lg={2} className="p-2">
          <Card.Img
            src={item.image}
            alt={item.name}
            className="img-fluid rounded"
            style={{ objectFit: "contain", height: "100px" }}
          />
        </Col>

        {/* Details column */}
        <Col xs={8} md={6} lg={7}>
          <Card.Body>
            <Card.Title className="fs-6 fw-semibold text-truncate">
              {item.name}
            </Card.Title>
            <Card.Text className="text-muted small">
              ₹{item.price}
            </Card.Text>
            <Card.Text className="fw-bold">
              Subtotal: ₹{subtotal}
            </Card.Text>
          </Card.Body>
        </Col>

        {/* Quantity & Remove column */}
        <Col xs={12} md={3} lg={3} className="p-2">
          <div className="d-flex justify-content-start justify-content-md-end align-items-center gap-2 flex-wrap">
            <ButtonGroup size="sm" className="me-2">
              <Button
                variant="outline-secondary"
                onClick={() => dispatch(decrementQty(item.id))}
              >
                -
              </Button>
              <Button variant="light" disabled className="border">
                {item.qty}
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => dispatch(incrementQty(item.id))}
              >
                +
              </Button>
            </ButtonGroup>

            <Button
              variant="link"
              className="text-danger text-decoration-none p-0"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </Button>
          </div>
        </Col>
      </Row>
    </Card>
  );
}

export default CartItem;


