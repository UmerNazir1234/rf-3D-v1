import React from "react";
import { CFooter } from "@coreui/react";

const AppFooter = () => {
  return (
    <CFooter className="bg-white flex-column pt-5 pb-5">
      <div className="d-flex align-items-center justify-content-center gap-2 mx-auto">
        <a
          href="https://www.rfarchitects.design"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black"
          style={{
            textDecoration: "none",
          }}
        >
          RFarchitects
        </a>
        <span className="ms-1">&copy; {new Date().getFullYear()}</span>
      </div>
      <div className="d-flex align-items-center justify-content-center gap-2 mx-auto">
        Made with 🐦 by RFTechnologies
      </div>
    </CFooter>
  );
};

export default React.memo(AppFooter);
