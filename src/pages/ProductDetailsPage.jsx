import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../slices/products/productsSlice";
import { useParams } from "react-router-dom";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((s) => s.products.selected);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
    </div>
  );
}