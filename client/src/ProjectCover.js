import React from "react";
import previews from "./project-previews.json";
export default function ProjectCover({ kind }) {
  if (kind === "playlog")
    return (
      <div className="preview-window preview-games">
        <div className="preview-top">
          <b>playlog ✳</b>
          <span>LA BIBLIOTECA</span>
        </div>
        <h4>Una partida más.</h4>
        <div className="preview-game-row">
          {previews.games.map((g) => (
            <div key={g.name}>
              <img src={g.image} alt="" loading="lazy" />
              <b>{g.name}</b>
              <small>Explorá el juego ↗</small>
            </div>
          ))}
        </div>
        <span className="preview-caption">
          VIDEOJUEGOS / EXPLORAR Y DESCUBRIR
        </span>
      </div>
    );
  if (kind === "meli")
    return (
      <div className="preview-window preview-meli">
        <div className="preview-meli-header">
          <b>
            mercado
            <br />
            libre
          </b>
          <span>
            Nunca dejes de buscar <i>⌕</i>
          </span>
        </div>
        <div className="preview-meli-body">
          <small>Tecnología / Productos</small>
          {previews.products.slice(0, 2).map((p) => (
            <div className="preview-product" key={p.title}>
              <img src={p.thumbnail} loading="lazy" alt="" />
              <div>
                <span>{p.title}</span>
                <strong>
                  {new Intl.NumberFormat("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0,
                  }).format(p.price * 1500)}
                </strong>
                <small>Ver producto →</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="preview-window preview-crypto">
      <div className="preview-top">
        <b>
          crypto<span>web</span> ↗
        </b>
        <span>MERCADO</span>
      </div>
      <div className="preview-crypto-title">
        <span>El mercado, en perspectiva.</span>
        <b>
          Bitcoin <small>BTC</small>
        </b>
      </div>
      <svg viewBox="0 0 500 110" aria-hidden="true">
        <defs>
          <linearGradient id="cover-chart" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#9aebbb" stopOpacity=".25" />
            <stop offset="100%" stopColor="#9aebbb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 90L30 78 55 86 85 63 110 70 140 53 170 60 205 42 235 52 265 32 290 39 320 20 350 29 380 15 410 22 450 6 475 16 500 3V110H0Z"
          fill="url(#cover-chart)"
        />
        <path
          d="M0 90L30 78 55 86 85 63 110 70 140 53 170 60 205 42 235 52 265 32 290 39 320 20 350 29 380 15 410 22 450 6 475 16 500 3"
          fill="none"
          stroke="#a1edc1"
          strokeWidth="2"
        />
      </svg>
      <div className="preview-coins">
        {[
          ["₿", "Bitcoin", "BTC"],
          ["Ξ", "Ethereum", "ETH"],
          ["◎", "Solana", "SOL"],
        ].map(([symbol, name, ticker]) => (
          <div key={ticker}>
            <i>{symbol}</i>
            <b>{name}</b>
            <span>{ticker}</span>
            <em>↗</em>
          </div>
        ))}
      </div>
    </div>
  );
}
