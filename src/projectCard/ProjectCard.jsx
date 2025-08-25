import React, { useState } from "react";

function ProjectCard(props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="project-card">
        <h4>{props.title}</h4>
        <p>{props.description}</p>
        <a href={props.link} onClick={handleOpenModal}>
          View Project
        </a>
      </div>
      {isModalOpen && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={handleCloseModal}>
              X
            </button>
            <iframe
              src={props.link}
              title={props.title}
              style={{
                width: "100%",
                height: "100%",
                border: "none",
              }}></iframe>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectCard;
