import { Link, useParams } from "react-router-dom";

function ProductDetailPage() {
  const params = useParams();

  return (
    <>
      <h1>Product Details!</h1>
      <p1>{params.productId}</p1>
      <p><Link to=".." relative="path" >Back</Link></p>
    </>
  );
}

export default ProductDetailPage;
