import React, { useContext, useEffect, useRef, useState, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "src/context/app/appContext";
import { CButton, CModal, CModalBody, CModalHeader, CModalTitle, CFormInput } from "@coreui/react";
import mernDashApi from "src/helpers/apiUtils";

function RenderItem({ item, onDelete, onShare }) {
  const navigate = useNavigate();  const [isPending, startTransition] = useTransition();  const { setNotification } = useContext(AppContext);
  const [sureDelete, setSureDelete] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const buttonRef = useRef(null);

  const previewUrl = item.scenes?.[0]?.panorama;

  const handleDownload = (e, url) => {
    e.stopPropagation();
    if (!url) return;
    const fileName = `${item?.title?.replace(/\s+/g, "_") || "raven-image"}.jpg`;
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  function renderItemImage(item) {
    if (item.scenes.length == 0)
      return (
        <div className="gallery__item__inner__thumb gallery__item__inner__thumb--loaded"></div>
      );
    let img = item.scenes[0].panorama;
    if (img) {
      return (
        <div
          className="gallery__item__inner__thumb gallery__item__inner__thumb--loaded"
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      );
    } else {
      return (
        <div className="gallery__item__inner__thumb gallery__item__inner__thumb--loaded"></div>
      );
    }
  }

  const handleDeleteRaven = function (e, id) {
    e.stopPropagation();
    if (!sureDelete) {
      startTransition(() => setSureDelete(true));
      return;
    }
    onDelete(id);
  };

  // handleCopy has been moved to parent Gallery component for Modal interaction

  useEffect(() => {
    function handleClickOutside(event) {
      if (buttonRef.current && !buttonRef.current.contains(event.target)) {
        startTransition(() => setSureDelete(false));
      }
    }

    if (sureDelete) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [sureDelete]);

  return (
    <div className="gallery__item__card">
      <div className="gallery__item gallery__item--current">
        <div
          className="gallery__item__inner"
          onClick={() =>
            startTransition(() => {
              navigate("/editor/" + item._id);
            })
          }
          onMouseEnter={() => startTransition(() => setIsHovered(true))}
          onMouseLeave={() => startTransition(() => setIsHovered(false))}
        >
          <div className={`gallery__item__overlay ${isHovered ? "gallery__item__overlay--visible" : ""}`}>
            <div className="gallery__item__overlay__top">
              <button
                className="gallery__item__overlay__plus"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  startTransition(() => setShowDownload((prev) => !prev));
                }}
                title="Download preview"
              >
                +
              </button>
              <button
                className={`gallery__item__overlay__download ${showDownload ? "gallery__item__overlay__download--visible" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload(e, previewUrl);
                }}
                title="Download preview image"
                type="button"
              >
                Download
              </button>
            </div>
            <div className="gallery__item__overlay__bottom">
              <div className="gallery__item__overlay__count">
                {item.scenesCount ?? item.scenes?.length ?? 0} scenes
              </div>
              <button
                className="gallery__item__overlay__share"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onShare(item._id);
                }}
                title="Share"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 16.08C17.24 16.08 16.56 16.38 16.05 16.88L8.91 12.7C8.96 12.47 9 12.24 9 12C9 11.76 8.96 11.53 8.91 11.3L15.96 7.16C16.5 7.69 17.21 8 18 8C19.66 8 21 6.66 21 5C21 3.34 19.66 2 18 2C16.34 2 15 3.34 15 5C15 5.24 15.04 5.47 15.09 5.7L8.04 9.84C7.5 9.31 6.79 9 6 9C4.34 9 3 10.34 3 12C3 13.66 4.34 15 6 15C6.79 15 7.5 14.69 8.04 14.16L15.14 18.34C15.09 18.56 15.06 18.78 15.06 19C15.06 20.66 16.4 22 18.06 22C19.72 22 21.06 20.66 21.06 19C21.06 17.34 19.72 16 18.06 16C18.06 16.08 18.06 16.08 18 16.08Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
          <img
            data-id="https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-svqcSJt07s7FNi249SaPXiKtgEzCD8DZ.jpg?t=1745916693"
            src="https://panoraven.s3.amazonaws.com/ravens/58386/588889/thumbnail-svqcSJt07s7FNi249SaPXiKtgEzCD8DZ.jpg?t=1745916693"
            alt=""
            className="vue-lazy gallery__item__inner__thumb--hidden loaded"
            data-ll-status="loaded"
            style={{ display: "none" }}
          />
          {renderItemImage(item)}
        </div>
        <div
          data-v-123c4cf3=""
          className={`delete-scene__wrapper ${
            sureDelete ? " delete-scene--pending" : ""
          }`}
        >
          <button
            data-v-123c4cf3=""
            className="delete-scene"
            ref={buttonRef}
            type="button"
            onClick={(e) => handleDeleteRaven(e, item._id)}
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          >
            <div data-v-123c4cf3="" className="delete-scene__img">
              <i data-v-123c4cf3="" className="delete-scene__img__svg-icon"></i>
            </div>
            <div
              data-v-123c4cf3=""
              className="delete-scene__overlay"
              style={{ width: sureDelete ? "78px" : "28px" }}
            >
              <span data-v-123c4cf3="">
                {sureDelete ? "Delete" : "Sure?"}
              </span>
            </div>
          </button>
        </div>
        <div
          data-v-0b789f74=""
          className="item-title__wrapper"
          style={{
            padding: "12px",
            position: "absolute",
            bottom: 0,
            width: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            color: "white",
          }}
        >
          <div
            data-v-0b789f74=""
            data-key="title"
            className="item-title item-title--title"
          >
            <div
              data-v-0b789f74=""
              className="item-title__inner item-title__text text-truncate"
            >
              <span data-v-0b789f74="" className="text-truncate" style={{
                textTransform: 'capitalize'
              }}>
                {item?.title}
              </span>
            </div>
          </div>
          <div
            data-v-0b789f74=""
            className="title__txt"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.6)",
            }}
          >
            {item?.title}
          </div>
        </div>
      </div>
    </div>
  );
}

function Gallery({ ravens, onDelete, onUpdate }) {
  const { setNotification } = useContext(AppContext);
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [shareItemId, setShareItemId] = useState(null);
  const [password, setPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const resetShareModalState = () => {
    setShareModalVisible(false);
    setShowPasswordInput(false);
    setPassword("");
    setIsSaving(false);
  };

  const handleCopyLink = (id) => {
    const link = `${window.location.origin}/embed/${id}`;
    navigator.clipboard
      .writeText(link)
      .then(() => {
        setNotification(false, "Copied to the Clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  const handleShareSubmit = async (isProtected) => {
    if (isProtected) {
      if (!password) {
        alert("Please enter a password!");
        return;
      }
      setIsSaving(true);
      try {
        await mernDashApi.post(`/api/raven/protect/${shareItemId}`, {
          isProtected: true,
          password: password
        });
        if (onUpdate) await onUpdate();
        handleCopyLink(shareItemId);
        setShareModalVisible(false);
        setPassword("");
      } catch (err) {
        alert(err.response?.data?.message || err.message || "Failed to set password.");
      } finally {
        setIsSaving(false);
      }
    } else {
      // Continue without password - explicitly turn off password protection to support clearing
      setIsSaving(true);
      try {
        await mernDashApi.post(`/api/raven/protect/${shareItemId}`, {
          isProtected: false
        });
        if (onUpdate) await onUpdate();
        handleCopyLink(shareItemId);
        setShareModalVisible(false);
        setPassword("");
      } catch (err) {
        alert(err.response?.data?.message || err.message || "Failed to clear password.");
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <>
      <div
        data-v-16bc3ddf=""
        className="viewer__gallery__wrapper viewer__gallery__wrapper--custom"
      >
        {ravens.length > 0 ? (
          <div className="h-100">
            <div className="viewer__gallery__body__inner">
              {ravens.map((item) => {
                return <RenderItem key={item._id} onDelete={onDelete} item={item} onShare={(id) => {
                  setShareItemId(id);
                  setShareModalVisible(true);
                  setShowPasswordInput(false);
                  setPassword("");
                }} />;
              })}
            </div>
          </div>
        ) : (
          <p style={{ padding: "1rem", textAlign: "center" }}>No items!</p>
        )}
      </div>

      <CModal visible={shareModalVisible} onClose={resetShareModalState}>
        <CModalHeader>
          <CModalTitle>Share Collection</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {!showPasswordInput ? (
            <div className="text-center py-3">
              <h6 className="mb-4">Do you want to protect this shared link with a password?</h6>
              <div className="d-flex flex-column gap-2 justify-content-center align-items-center">
                <CButton color="primary" className="w-100 max-w-250 py-2" onClick={() => {
                  setPassword("");
                  setShowPasswordInput(true);
                }}>
                  Yes, Add Password
                </CButton>
                <CButton color="secondary" className="w-100 max-w-250 py-2" onClick={() => handleShareSubmit(false)}>
                  No, Continue Without Password
                </CButton>
              </div>
            </div>
          ) : (
            <div>
              <h6 className="mb-3">Set Password for Share Link</h6>
              <CFormInput
                type="password"
                autoComplete="new-password"
                name="share-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mb-3"
              />
              <div className="d-flex gap-2 justify-content-end">
                <CButton color="light" onClick={() => setShowPasswordInput(false)}>
                  Back
                </CButton>
                <CButton color="primary" onClick={() => handleShareSubmit(true)} disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save & Copy Share Link"}
                </CButton>
              </div>
            </div>
          )}
        </CModalBody>
      </CModal>
    </>
  );
}

export default Gallery;
