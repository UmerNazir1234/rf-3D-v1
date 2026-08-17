import React from "react";
import { CProgress } from "@coreui/react";

export const UserInfoSection = ({
  avatar,
  username,
  subscriptionStatus,
  planName,
  usedBandwidth,
  totalBandwidth,
  resetDate,
}) => {
  const progressPercent = (usedBandwidth / totalBandwidth) * 100;

  return (
    <section className="info__wrapper my-4">
      <div className="info d-flex flex-column flex-lg-row align-items-center justify-content-between">
        {/* User Bio */}
        <div
          className="info__user-bio__wrapper d-flex flex-column flex-md-row align-items-center mb-3 mb-lg-0 p-1"
        // style={{
        //   background:
        //     "linear-gradient(90deg, rgba(83,81,255,.075) -1.07%, rgba(237,240,255,0))",
        //   borderTopLeftRadius: "67px",
        //   borderBottomLeftRadius: "67px",
        // }}
        >
          <div className="info__user-bio__avatar mr-md-3 mb-3 mb-md-0">
            <img
              src={avatar}
              alt={username}
              className="img-fluid rounded-circle shadow-sm"
              style={{ height: "125px", width: "125px", backgroundColor: 'white', objectFit: 'contain', padding: '4px' }}
            />
          </div>
          <div className="info__user-bio__subscription_info d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex flex-column flex-md-row align-items-center align-items-md-end mb-2 mb-md-0">
                <p className="info__user-bio__name mr-md-1 mb-0 fs-5 text-rfsecondary font-weight-bold">
                  {username}
                </p>
                <span className="info__user-bio__status dashboardTextPrimary font-12 mb-1">
                  {subscriptionStatus}
                </span>
              </div>
              <span className="info__user-bio__plan text-rfSecondary fs-6">
                {planName} plan
              </span>
            </div>
            <div className="info__user-bio__breadcrumbs d-flex align-items-center mt-3 gap-2">
              <span className="">Dashboard</span>
              {/* <a
                href="/account"
                className="text-decoration-none text-muted mx-2"
              >
                Account
              </a> */}
            </div>
          </div>
        </div>

        {/* Bandwidth Info */}
        {/* <div className="info__bandwidth__wrapper mt-3 mt-lg-0">
          <div className="info__bandwidth d-flex flex-column">
            <div className="info__bandwidth__header d-flex align-items-center justify-content-between mb-1">
              <p className="mb-0 text-capitalize rf-planner">
                <span className="dashboardTextPrimary font-16 font-weight-bold rf-planner">
                  {planName}
                </span>{" "}
                Plan
              </p>
              <span className="info__bandwidth__header__used-bandwidth font-12 ">
                Used bandwidth
              </span>
            </div>
            <CProgress
              value={progressPercent}
              className="mb-2"
              style={{
                height: "14px",
                borderRadius: "12px",
                background: "#e8effa",
              }}
              color="primary"
            />
            <div className="info__bandwidth__footer d-flex align-items-center justify-content-between rf-planner">
              <span>
                {usedBandwidth}Mb / {totalBandwidth}Gb
              </span>
              <span className="font-12">Reset on {resetDate}</span>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};
