import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderNav,
  CHeaderToggler,
  CNavLink,
  CNavItem,
  CImage,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilBell, cilEnvelopeOpen, cilList, cilMenu } from "@coreui/icons";

import { AppBreadcrumb } from "./index";
import { AppHeaderDropdown } from "./header/index";
import logo from "src/assets/images/rf-architects-logo.png";
import { TopNav } from "src/views/dashboard/components/DashboardNavbar";

const AppHeader = () => {
  const dispatch = useDispatch();
  const sidebarShow = useSelector((state) => state.sidebarShow);

  return (
    <CHeader position="sticky" className="mb-4 border-0">
      <CContainer className="dashboard-menu d-flex align-items-center justify-content-between py-2 w-100">
        <div className="d-flex align-items-center">
          <CImage
            src={logo}
            className="img-fluid"
            style={{ maxHeight: '40px', maxWidth: '100%', height: 'auto', objectFit: 'contain' }}
          />
        </div>
        <CHeaderBrand className="mx-auto d-none" to="/">
          <h4>Rf Architects</h4>
        </CHeaderBrand>
        <div className="d-flex align-items-center gap-2">
          <TopNav />
          <CHeaderNav className="ms-2">
            <AppHeaderDropdown />
          </CHeaderNav>
        </div>
      </CContainer>
    </CHeader>
  );
};

export default AppHeader;
