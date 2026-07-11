import React, { useState } from "react";
import {
  CNav,
  CNavItem,
  CNavLink,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CNavbarToggler,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  COffcanvasBody,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilMenu } from "@coreui/icons";

export const TopNav = () => {
  const [visible, setVisible] = useState(false);
  const [activeLang, setActiveLang] = useState("English");

  const myNavItems = [
    { label: "Home", href: "#home", active: true },
    { label: "Quick upload", href: "#quick" },
    { label: "Pricing/FAQs", href: "#pricing" },
    { label: "Tutorials", href: "#tutorials" },
  ];

  const languages = ["English", "Français", "Spanish"];
  const flag = ["us", "fr", "es"];

  return (
    <>
      {/* ------------------------ */}
      {/* DESKTOP NAV (unchanged) */}
      {/* ------------------------ */}
      <CNav className="justify-content-center align-items-center gap-3 d-none d-lg-flex">
        {myNavItems.map((item) => (
          <CNavItem key={item.label}>
            <CNavLink
              className="dashboard-nav-list"
              href={item.href}
              active={item.active}
            >
              {item.label}
            </CNavLink>
          </CNavItem>
        ))}

        <CDropdown variant="nav-item" className="dashboard-nav-list">
          <CDropdownToggle color="secondary"> {activeLang}</CDropdownToggle>
          <CDropdownMenu>
            {languages.map((lang) => (
              <CDropdownItem
                className="font-12 rf-textPrimary d-flex align-items-center"
                key={lang}
                onClick={() => setActiveLang(lang)}
              >
                <img
                  src={`https://flagcdn.com/20x15/${
                    flag[languages.indexOf(lang)]
                  }.png`}
                  alt={lang}
                  style={{ width: "20px", marginRight: "8px" }}
                />
                {lang}
              </CDropdownItem>
            ))}
          </CDropdownMenu>
        </CDropdown>
      </CNav>

      {/* ------------------------ */}
      {/* MOBILE: HAMBURGER BUTTON */}
      {/* ------------------------ */}
      <div className="d-flex d-lg-none align-items-center">
        <CNavbarToggler
          className="border-0 p-1"
          onClick={() => setVisible(true)}
        >
          <CIcon icon={cilMenu} size="lg" />
        </CNavbarToggler>
      </div>

      {/* ------------------------ */}
      {/* MOBILE OFFCANVAS MENU   */}
      {/* ------------------------ */}
      <COffcanvas
        placement="start"
        visible={visible}
        onHide={() => setVisible(false)}
      >
        <COffcanvasHeader>
          <COffcanvasTitle>Menu</COffcanvasTitle>
        </COffcanvasHeader>

        <COffcanvasBody>
          <CNav className="flex-column gap-2">
            {/* Same Nav Items */}
            {myNavItems.map((item) => (
              <CNavItem key={item.label}>
                <CNavLink
                  href={item.href}
                  active={item.active}
                  onClick={() => setVisible(false)}
                >
                  {item.label}
                </CNavLink>
              </CNavItem>
            ))}

            {/* Language Dropdown */}
            <CDropdown variant="nav-item">
              <CDropdownToggle color="secondary">{activeLang}</CDropdownToggle>
              <CDropdownMenu className="w-100">
                {languages.map((lang) => (
                  <CDropdownItem
                    key={lang}
                    className="d-flex align-items-center"
                    onClick={() => {
                      setActiveLang(lang);
                      setVisible(false);
                    }}
                  >
                    <img
                      src={`https://flagcdn.com/20x15/${
                        flag[languages.indexOf(lang)]
                      }.png`}
                      alt={lang}
                      style={{ width: "20px", marginRight: "8px" }}
                    />
                    {lang}
                  </CDropdownItem>
                ))}
              </CDropdownMenu>
            </CDropdown>
          </CNav>
        </COffcanvasBody>
      </COffcanvas>
    </>
  );
};
