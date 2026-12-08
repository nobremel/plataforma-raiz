export default function MapaDaPlanta() {
  return (
    <div className="raiz-map-container">
      <h3 className="raiz-title">Mapa da Planta Mundo Raiz</h3>

      <div className="raiz-map-plant">

        <a href="/curriculo/flores" className="raiz-map-node raiz-map-flores">
          🌸 Flores
        </a>

        <div className="raiz-map-branch"></div>

        <a href="/curriculo/folhas" className="raiz-map-node raiz-map-folhas">
          🍃 Folhas
        </a>

        <div className="raiz-map-branch"></div>

        <a href="/curriculo/caule" className="raiz-map-node raiz-map-caule">
          🌿 Caule
        </a>

        <div className="raiz-map-branch"></div>

        <a href="/curriculo/raizes" className="raiz-map-node raiz-map-raizes">
          🌳 Raízes
        </a>

        <div className="raiz-map-branch"></div>

        <a href="/curriculo/frutos" className="raiz-map-node raiz-map-frutos">
          🍎 Frutos
        </a>

      </div>
    </div>
  );
}

