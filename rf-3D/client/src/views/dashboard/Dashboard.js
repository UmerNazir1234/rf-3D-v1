import React, { useContext, useEffect, useState, useTransition } from "react";

import { CBadge, CButton, CCard, CCardBody, CCardHeader } from "@coreui/react";
import { useNavigate, useLocation } from "react-router-dom";
import mernDashApi from "src/helpers/apiUtils";
import _ from "lodash";
import ViewLoader from "src/components/Loaders/ViewLoader";
import { AppContext } from "src/context/app/appContext";
import Gallery from "./components/Gallery";
import { UserInfoSection } from "./components/DashboardHeader";
import avatar from "src/assets/images/logo1_transparent.png";
import { UserContext } from "src/context/userState/userContext";
import {
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CFormInput,
  CFormSelect,
  CContainer,
  CRow,
  CCol,
} from "@coreui/react";

const Dashboard = () => {
  const { setNotification } = useContext(AppContext);
  const { state: userState } = useContext(UserContext);
  const me = userState?.me;
  const navigate = useNavigate();
  const location = useLocation();
  const [isPending, startTransition] = useTransition();
  const [ravens, setRavens] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const [activeTab, setActiveTab] = useState("ravenLanding");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const totalRavens = ravens.length;

  const filteredRavens = ravens
    .filter((raven) =>
      (raven.title || "").toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (filter === "Recent") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

  const onAiInsight = () => {
    startTransition(() => {
      setIsAiLoading(true);
    });
    setTimeout(() => {
      alert("AI Insight generated!");
      startTransition(() => {
        setIsAiLoading(false);
      });
    }, 800);
  };

  const getRavens = async function () {
    try {
      const { data } = await mernDashApi.get("/api/raven/all");
      const ravensList = data?.ravens || [];
      // show initial data quickly
      startTransition(() => setRavens(ravensList));

      // fetch full raven details in parallel to get accurate scene counts
      const detailPromises = ravensList.map((r) =>
        mernDashApi.get(`/api/raven/${r._id}`).catch((e) => ({ error: e }))
      );
      const results = await Promise.all(detailPromises);

      const merged = ravensList.map((r, idx) => {
        const res = results[idx];
        if (res && !res.error && res.data && res.data.raven) {
          const full = res.data.raven;
          return { ...r, scenes: full.scenes || r.scenes || [], scenesCount: (full.scenes || []).length };
        }
        return { ...r, scenesCount: r.scenes?.length || 0 };
      });

      startTransition(() => setRavens(merged));
    } catch (err) {
      setNotification(true, err.message);
    } finally {
      startTransition(() => setIsLoading(false));
    }
  };

  const handleCreate = async function (e) {
    startTransition(() => setIsCreating(true));
    try {
      const data = await mernDashApi.post("/api/raven/create");
      const { raven } = data.data;
      window.localStorage.setItem("pendingRavenId", raven._id);
      startTransition(() => {
        navigate("/editor/" + raven._id);
      });
      setNotification(false, "Draft created. Upload a scene and click Save when ready.");
    } catch (error) {
      setNotification(true, error.message || "Unable to create a draft right now.");
    } finally {
      startTransition(() => setIsCreating(false));
    }
  };

  const handleDelete = async function (id) {
    try {
      const data = await mernDashApi.delete("/api/raven/" + id);
      const { ravens, message } = data.data;
      startTransition(() => setRavens(ravens));
      setNotification(false, message);
    } catch (error) {
      setNotification(true, error.message);
    }
  };

  useEffect(() => {
    // Fetch ravens when component mounts or when navigating back to dashboard
    getRavens();
  }, [location.pathname]);

  if (isLoading) return <ViewLoader />;

  return (
    <>
      <UserInfoSection
        username={me?.name || "Risha Rao"}
        planName={"Starter"}
        avatar={avatar}
        resetDate={"2024-07-01"}
        subscriptionStatus={me?.role || "Pro"}
        usedBandwidth={50}
        totalBandwidth={100}
      />
      <h4 className="my-5">My Dashboard</h4>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <p className="mb-1 text-muted">Total collections</p>
          <h5 className="mb-0">{totalRavens}</h5>
        </div>
        <div className="badge bg-primary text-white py-2 px-3">
          {totalRavens} items
        </div>
      </div>

      <CContainer >
        <CRow className="align-items-end mb-4">
          <CCol xs="12" md="6">
            <div className="dashboard-nav-wrapper">
              <CNav variant="tabs" className="cnav-custom">
                <CNavItem className="nav-items-custom">
                  <CNavLink
                    active={activeTab === "ravenLanding"}
                    onClick={() => startTransition(() => setActiveTab("ravenLanding"))}
                    style={{ cursor: "pointer" }}
                  >
                    Ravens
                  </CNavLink>
                </CNavItem>

                <CNavItem className="nav-items-custom">
                  <CNavLink
                    active={activeTab === "viewer"}
                    onClick={() => startTransition(() => setActiveTab("viewer"))}
                    style={{ cursor: "pointer" }}
                  >
                    Loading Logo
                  </CNavLink>
                </CNavItem>

                <CNavItem className="nav-items-custom">
                  <CNavLink
                    active={activeTab === "settings"}
                    onClick={() => startTransition(() => setActiveTab("settings"))}
                    style={{ cursor: "pointer" }}
                  >
                    View default settings
                  </CNavLink>
                </CNavItem>
              </CNav>
            </div>
          </CCol>
          <CCol
            xs="12"
            md="6"
            className="d-flex gap-2 flex-column flex-sm-row justify-content-end mt-3 mt-md-0"
          >
            <CFormSelect
              value={filter}
              onChange={(e) => startTransition(() => setFilter(e.target.value))}
              style={{ minWidth: 150 }}
            >
              <option value="All">All</option>
              <option value="Recent">Recent</option>
            </CFormSelect>

            <CFormInput
              type="text"
              placeholder="Search Raven"
              value={searchTerm}
              onChange={(e) => startTransition(() => setSearchTerm(e.target.value))}
              style={{ minWidth: 240 }}
            />

            {/* <CButton
              color="primary"
              disabled={isAiLoading}
              onClick={onAiInsight}
            >
              {isAiLoading ? "Loading..." : "✨ AI"}
            </CButton> */}
          </CCol>
        </CRow>
        <CTabContent>
          <CTabPane visible={activeTab === "ravenLanding"}>
            <CCard className="mb-4 bg-white border-0">
              <CCardHeader className="d-flex justify-content-between align-items-center bg-white border-0">
                <div>
                  <strong>Ravens</strong>
                  <span className="text-muted ms-2">({filteredRavens.length} collections)</span>
                </div>
                <CButton
                  color="success"
                  onClick={handleCreate}
                  disabled={isCreating}
                >
                  + Create
                </CButton>
              </CCardHeader>
              <CCardBody style={{ padding: 0 }}>
                <Gallery ravens={filteredRavens} onDelete={handleDelete} onUpdate={getRavens} />
              </CCardBody>
            </CCard>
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
    </>
  );
};

export default Dashboard;
