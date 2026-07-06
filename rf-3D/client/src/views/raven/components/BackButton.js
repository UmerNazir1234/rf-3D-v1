import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function BackButton() {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const handleExpand = function (e) {
    e.stopPropagation();
    setExpanded(!expanded);
  };

  const handleHomeClick = (e) => {
    e.stopPropagation();
    navigate("/dashboard");
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    setExpanded(false);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className="main-back-button" ref={containerRef}>
      <div className="back-button__wrapper is-fixed">
        <div className="back-button" data-click-outside-id="8">
          <div
            className="back-button__overlay"
            style={
              expanded
                ? {
                  width: "172px",
                  boxShadow: "rgba(0, 0, 0, 0.15) 1px 1px 5px",
                }
                : {}
            }
          >
            <div
              className="back-button__overlay__inner"
              data-expanded={expanded}
            >
              <div className="back-button__overlay__btn back-button__overlay__btn--delete" onClick={handleDeleteClick}>
                <div className="back-button__overlay__btn__inner">
                  <svg
                    width="19"
                    height="21"
                    viewBox="0 0 19 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.83152 18.5769C1.83152 19.8461 2.99979 20.8846 4.42768 20.8846H14.8123C16.2402 20.8846 17.4084 19.8461 17.4084 18.5769V4.73074H1.83152V18.5769ZM5.02479 10.3615L6.85508 8.73459L9.61999 11.1807L12.3719 8.73459L14.2022 10.3615L11.4503 12.8077L14.2022 15.2538L12.3719 16.8807L9.61999 14.4346L6.86806 16.8807L5.03777 15.2538L7.7897 12.8077L5.02479 10.3615ZM14.1633 1.2692L12.8652 0.115356H6.37479L5.07672 1.2692H0.533447V3.57689H18.7065V1.2692H14.1633Z"
                      fill="white"
                    ></path>
                  </svg>
                </div>
              </div>
              <div className="back-button__overlay__btn back-button__overlay__btn--home" onClick={handleHomeClick}>
                <div className="back-button__overlay__btn__inner">
                  <svg
                    viewBox="0 0 20 22"
                    className="vue-svg-icon vue-svg-icon--stroke"
                    fill="none"
                    stroke="#fff"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 21V11h6v10M1 8l9-7 9 7v11a2 2 0 01-2 2H3a2 2 0 01-2-2V8z"
                      stroke="inherit"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="back-button__icon" onClick={handleExpand}>
            <svg
              width="17"
              height="16"
              viewBox="0 0 17 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.99995 1.20001L1.19995 8.00001L7.99995 14.8"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M16 8H3"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BackButton;
