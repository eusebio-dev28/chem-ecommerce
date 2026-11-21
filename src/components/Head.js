import React from 'react';
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";


export default function Head() {
  return <header>
    <div className="inner-content">
        <div className="left-side">
            <h2>Dê um novo estilo ao seu trabalho</h2>
            <p>Sucesso nem sempre tem a ver com grandeza. Tem a ver com consistência. Trabalho duro e constante supera o talento.</p>
            
            <Link to="/produtos" className="see-more-btn"> 
            <span>Ver produtos</span>
            <FontAwesomeIcon icon={faChevronRight} /> 
            </Link>
        </div>
        <div className="right-side">
            <img src="/images/header-image.png" alt="Dispositivos tecnológicos" />
        </div>
    </div>
  </header>
}
