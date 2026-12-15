import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faMoneyBill } from "@fortawesome/free-solid-svg-icons";

export default function Produtos({ id, name, image, price, rating }) {
  const stars = "★".repeat(Math.round(rating));

  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h3 className="name">{name}</h3>
      <p className="rating">
        <span>Avaliação:</span>
        <span className="rating-stars" aria-label={`${rating} estrelas`}>{stars}</span>
      </p>
      <p className="price"><strong>Preço:</strong> {price} Kz</p>
      <Link to={`/produtos/${id}/checkout`} className="buy-now-btn">
        <span>Comprar agora</span>
        <FontAwesomeIcon icon={faMoneyBill} />
      </Link>

      <button className="add-to-cart-btn">
        <span>Adicionar ao carrinho</span>
        <FontAwesomeIcon icon={faShoppingCart} />
      </button>
    </article>
  );
}