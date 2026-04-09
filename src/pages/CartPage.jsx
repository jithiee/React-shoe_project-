// CartPage.jsx
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (items.length === 0) {
    return (
      <Container className="min-vh-50 d-flex justify-content-center align-items-center py-5">
        <p className="text-muted fs-4">Cart is empty</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="g-4">
        {/* Left column: Cart items */}
        <Col md={8}>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </Col>

        {/* Right column: Order Summary card */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title className="fs-5 fw-semibold mb-3">
                Order Summary
              </Card.Title>
              <div className="d-flex justify-content-between mb-2">
                <span>Items</span>
                <span>{items.length}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Total</span>
                <span>₹{totalAmount}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-6 mb-4">
                <span>Grand Total</span>
                <span>₹{totalAmount}</span>
              </div>
              <Button variant="primary" className="w-100 py-2">
                Proceed to Pay
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}