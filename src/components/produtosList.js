import React from "react";
import Produtos from "./Produtos";

export default function ProdutosList({ products }) {
  if (!Array.isArray(products) || products.length === 0) {
    return <p className="products-loading">A carregar produtos...</p>;
  }

  return (
    <div className="lista-produtos">
      {products.map((product) => (
        <Produtos
          key={product.id}
          id={product.id}
          name={product.name}
          image={product.image}
          rating={product.rating}
          price={product.price}
        />
      ))}
    </div>
  );
}