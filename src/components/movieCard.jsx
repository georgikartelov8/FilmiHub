import { useState } from "react";
import Modal from "./OverviewModal";

const MovieCard = function ({
  id,
  src,
  posterpath,
  alt,
  title,
  year,
  stariconsrc,
  movierates,
  overview,
}) {
  const [modal, setModal] = useState(false);

  return (
    <div key={id} className="movieCard">
      <img src={`${src}${posterpath}`} alt={alt} />
      <div className="movieInfo">
        <div className="titleAndInfo">
          <h3>{title}</h3>
          <p onClick={() => setModal(true)} className="moreInfo">
            More info
          </p>
        </div>
        <h4>{year}</h4>
        <div>
          <img src={stariconsrc} />
          <p>{movierates}</p>
        </div>
      </div>
      {modal && (
        <Modal
          src={src}
          posterpath={posterpath}
          overview={overview}
          onClose={() => setModal(false)}
        ></Modal>
      )}
    </div>
  );
};

export default MovieCard;
