import React, { useState } from "react";
import {
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CFormInput,
  CFormSelect,
  CButton,
  CContainer,
  CRow,
  CCol,
} from "@coreui/react";

const DashboardTabs = () => {
  const [activeTab, setActiveTab] = useState("ravenLanding");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const onAiInsight = () => {
    setIsAiLoading(true);
    setTimeout(() => {
      alert("AI Insight generated!");
      setIsAiLoading(false);
    }, 800);
  };

  return (
    <CContainer>
      <CRow className="align-items-end mb-4">
        <CCol xs="12" md="6">
          <CNav variant="tabs">
            <CNavItem>
              <CNavLink
                active={activeTab === "ravenLanding"}
                onClick={() => setActiveTab("ravenLanding")}
                style={{ cursor: "pointer" }}
              >
                {/* <img
                  src="/raven-logo.png"
                  alt="Raven Logo"
                  style={{ width: 16, height: 16, marginRight: 6 }}
                /> */}
                Ravens
              </CNavLink>
            </CNavItem>

            <CNavItem>
              <CNavLink
                active={activeTab === "viewer"}
                onClick={() => setActiveTab("viewer")}
                style={{ cursor: "pointer" }}
              >
                Loading Logo
              </CNavLink>
            </CNavItem>

            <CNavItem>
              <CNavLink
                active={activeTab === "settings"}
                onClick={() => setActiveTab("settings")}
                style={{ cursor: "pointer" }}
              >
                View default settings
              </CNavLink>
            </CNavItem>
          </CNav>
        </CCol>
        <CCol
          xs="12"
          md="6"
          className="d-flex gap-2 flex-column flex-sm-row justify-content-end mt-3 mt-md-0"
        >
          <CFormSelect
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ minWidth: 150 }}
          >
            <option value="All">All</option>
            <option value="Recent">Recent</option>
          </CFormSelect>

          <CFormInput
            type="text"
            placeholder="Search Raven"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ minWidth: 240 }}
          />

          {/* <CButton color="primary" disabled={isAiLoading} onClick={onAiInsight}>
            {isAiLoading ? "Loading..." : "✨ AI"}
          </CButton> */}
        </CCol>
      </CRow>
      <CTabContent>
        <CTabPane visible={activeTab === "ravenLanding"}>
          <h4>Raven Landing</h4>
          <p>Welcome to the Raven Landing dashboard.</p>
        </CTabPane>

        <CTabPane visible={activeTab === "viewer"}>
          <h4>Viewer</h4>
          <p>This is the viewer section.</p>
        </CTabPane>

        <CTabPane visible={activeTab === "settings"}>
          <h4>Settings</h4>
          <p>Settings content goes here.</p>
        </CTabPane>
      </CTabContent>
    </CContainer>
  );
};

export default DashboardTabs;
