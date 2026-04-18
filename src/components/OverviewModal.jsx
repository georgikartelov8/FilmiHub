import "./Modal.scss";
const Modal = function ({ overview, onClose, src, posterpath }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="poster">
          <img src={`${src}${posterpath}`} />
        </div>
        <div>
          <button onClick={onClose} className="close-button">
            &times;
          </button>
          <h2>Overview</h2>
          <p>{overview}</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;
