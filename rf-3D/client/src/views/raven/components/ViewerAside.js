import React, { useContext, useState } from 'react'
import InitialView from './InitialView'
import { AppContext } from 'src/context/app/appContext'
import AddSceneModel from './AddSceneModel';
import Scene from './Scene';
import { uploadFileDirectToR2 } from 'src/helpers/uploadHelper';


function ViewerAside() {
    const { state, setScenes, changeIsDirty } = useContext(AppContext);
    const { showInitialView, scenes } = state;
    const [showModal, setShowModal] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');

    const handleSceneAdd = async function (file) {
        setIsUploading(true);
        setUploadError('');
        try {
            const uploadedFile = await uploadFileDirectToR2(file);
            const panoramaUrl = uploadedFile?.url;
            if (!panoramaUrl) {
                throw new Error('The scene upload did not return a valid file URL.');
            }

            const existingScenes = window.rfa?.getScenes?.() || [];
            if (existingScenes.some((scene) => scene.panorama === panoramaUrl || scene.panoramaId === uploadedFile.id)) {
                setUploadError('This scene has already been added.');
                return;
            }

            window.rfa.addScene({
                panorama: {
                    url: panoramaUrl,
                    id: uploadedFile.id
                },
                tag: 'map'
            })
            setScenes(window.rfa.getScenes());
            changeIsDirty(true);
            setShowModal(false)
            setUploadProgress(100)
        } catch (error) {
            console.error("Upload failed:", error);
            const message = error?.response?.data?.message || error?.message || 'Upload failed. Make sure the file size and format are correct.';
            setUploadError(message)
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <>
            <AddSceneModel
                visible={showModal}
                setVisible={setShowModal}
                onChange={handleSceneAdd}
                progress={uploadProgress}
                isSubmitting={isUploading}
                errorMessage={uploadError}
            />
            <div data-v-16bc3ddf="" data-v-0b552440="" className="viewer-aside">
                <div data-v-16bc3ddf="" className="viewer__gallery__wrapper viewer-aside__item">
                    <div className="viewer__gallery__dropzone" style={{ display: 'none' }}>
                        <div className="viewer__gallery__dropzone__inner" style={{ backgroundImage: "url(data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='30' ry='30' x='1.5' y='1.5' stroke='%23617BE5FF' strokeWidth='3' strokeDasharray='30%2c 30' stroke-dashoffset='0' stroke-linecap='round'/%3e%3c/svg%3e)" }}>
                            <svg width="111" height="111" viewBox="0 0 111 111" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="51.4474" y="2" width="57.5526" height="56.3486" rx="6" stroke="#617BE5" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8"></rect>
                                <g filter="url(#filter0_d-2)">
                                    <rect x="2" y="47.1903" width="60.4302" height="59.166" rx="6" fill="url(#paint0_radial-2)"></rect>
                                </g>
                                <path d="M93.87 36.9701C93.1185 36.9701 92.5094 37.5792 92.5094 38.3307V42.9747C92.5094 43.9317 91.7309 44.7102 90.774 44.7102H69.1016C68.1446 44.7102 67.3661 43.9316 67.3661 42.9747V38.3307C67.3661 37.5792 66.757 36.9701 66.0056 36.9701C65.2542 36.9701 64.645 37.5792 64.645 38.3307V42.9747C64.645 45.4321 66.6443 47.4314 69.1017 47.4314H90.774C93.2315 47.4314 95.2307 45.4321 95.2307 42.9747V38.3307C95.2306 37.5792 94.6215 36.9701 93.87 36.9701Z" fill="#617BE5"></path>
                                <path d="M87.0919 29.6284C86.5605 29.0971 85.6991 29.0971 85.1677 29.6284L79.9377 34.8585L74.7076 29.6284C74.1763 29.0972 73.3148 29.0971 72.7835 29.6284C72.2522 30.1598 72.2522 31.0212 72.7835 31.5525L78.9756 37.7446C79.2308 37.9998 79.5769 38.1431 79.9377 38.1431C80.2986 38.1431 80.6446 37.9998 80.8998 37.7446L87.0919 31.5525C87.6231 31.0213 87.6231 30.1598 87.0919 29.6284Z" fill="#617BE5"></path>
                                <path d="M79.9379 13.7495C79.1865 13.7495 78.5774 14.3587 78.5774 15.1101V36.7825C78.5774 37.5339 79.1866 38.143 79.9379 38.143C80.6894 38.143 81.2985 37.5339 81.2985 36.7825V15.1101C81.2985 14.3587 80.6894 13.7495 79.9379 13.7495Z" fill="#617BE5"></path>
                                <defs>
                                    <filter id="filter0_d-2" x="0" y="45.1903" width="66.4302" height="65.166" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"></feColorMatrix>
                                        <feOffset dx="1" dy="1"></feOffset>
                                        <feGaussianBlur stdDeviation="1.5"></feGaussianBlur>
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"></feColorMatrix>
                                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow"></feBlend>
                                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape"></feBlend>
                                    </filter>
                                    <radialGradient id="paint0_radial-2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16.3881 46.9012) rotate(75.0935) scale(61.5256 62.8402)">
                                        <stop stopColor="#617BE5"></stop>
                                        <stop offset="1" stopColor="#69D3C2"></stop>
                                    </radialGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>
                    <div className="viewer__gallery">
                        <div className="viewer__gallery__body simplebar-custom">
                            <div className="h-100" data-simplebar="init">
                                <div className="simplebar-wrapper" style={{ margin: '0px' }}>
                                    <div className="simplebar-height-auto-observer-wrapper">
                                        <div className="simplebar-height-auto-observer"></div>
                                    </div>
                                    <div className="simplebar-mask">
                                        <div className="simplebar-offset" style={{ right: '0px', bottom: '0px' }}>
                                            <div className="simplebar-content-wrapper" style={{ height: '100%', overflow: 'hidden scroll' }}>
                                                <div className="simplebar-content" style={{ padding: '0px' }}>
                                                    <div className="viewer__gallery__body__inner">
                                                        <div className="viewer__gallery__add-mobile">
                                                            <button type="button" className="viewer__gallery__add-mobile__button" onClick={() => setShowModal(true)}>
                                                                <span className="viewer__gallery__add-mobile__icon">+</span>
                                                            </button>
                                                        </div>
                                                        <div className="smooth-dnd-container vertical">
                                                            {scenes.map((scene) => {
                                                                return <Scene scene={scene} />
                                                            })}
                                                        </div>
                                                        <div className="gallery__item__placeholders">
                                                            <div className="gallery__item__placeholder list-complete-item w-100" >
                                                                <div className="gallery__item__card">
                                                                    <div className="gallery__item">
                                                                        <div className="gallery__item__inner">
                                                                            <div className="gallery__item__inner__thumb gallery__item__inner__thumb--placeholder">
                                                                                <svg xmlns="http://www.w3.org/2000/svg" width="75" height="18" fill="none" viewBox="0 0 75 18">
                                                                                    <g className="loader points">
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M18.948 8.798c0 4.86-4.241 8.798-9.474 8.798C4.242 17.596 0 13.657 0 8.798S4.242 0 9.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 14"></path>
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M46.948 8.798c0 4.86-4.241 8.798-9.474 8.798-5.232 0-9.474-3.939-9.474-8.798S32.242 0 37.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 15"></path>
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M74.948 8.798c0 4.86-4.241 8.798-9.474 8.798-5.232 0-9.474-3.939-9.474-8.798S60.242 0 65.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 16"></path>
                                                                                    </g>
                                                                                    <defs>
                                                                                        <linearGradient id="gradient-gallery-placeholder-animate" x1="0%" y1="0%" x2="0%" y2="100%">
                                                                                            <stop offset="-1.17247" stopColor="#EEF4FC">
                                                                                                <animate attributeName="offset" values="-2; 1" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                            <stop offset="-0.672466" stopColor="rgba(232, 239, 250, 0)">
                                                                                                <animate attributeName="offset" values="-1.5; 1.5" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                            <stop offset="-0.172466" stopColor="#EEF4FC">
                                                                                                <animate attributeName="offset" values="-1; 2" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                        </linearGradient>
                                                                                        <linearGradient id="gradient-gallery-placeholder-static" x1="9.474" x2="9.474" y1="0" y2="17.596" gradientUnits="userSpaceOnUse" className="paint0_linear">
                                                                                            <stop stopColor="#EEF4FC"></stop>
                                                                                            <stop offset="1" stopColor="#E8EFFA" stopOpacity="0"></stop>
                                                                                        </linearGradient>
                                                                                    </defs>
                                                                                </svg>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="gallery__item__placeholder list-complete-item w-100" >
                                                                <div className="gallery__item__card">
                                                                    <div className="gallery__item">
                                                                        <div className="gallery__item__inner">
                                                                            <div className="gallery__item__inner__thumb gallery__item__inner__thumb--placeholder">
                                                                                <svg xmlns="http://www.w3.org/2000/svg" width="75" height="18" fill="none" viewBox="0 0 75 18">
                                                                                    <g className="loader points">
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M18.948 8.798c0 4.86-4.241 8.798-9.474 8.798C4.242 17.596 0 13.657 0 8.798S4.242 0 9.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 14"></path>
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M46.948 8.798c0 4.86-4.241 8.798-9.474 8.798-5.232 0-9.474-3.939-9.474-8.798S32.242 0 37.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 15"></path>
                                                                                        <path fill="url(#gradient-gallery-placeholder-static)" d="M74.948 8.798c0 4.86-4.241 8.798-9.474 8.798-5.232 0-9.474-3.939-9.474-8.798S60.242 0 65.474 0c5.233 0 9.474 3.94 9.474 8.798z" className="Ellipse 16"></path>
                                                                                    </g>
                                                                                    <defs>
                                                                                        <linearGradient id="gradient-gallery-placeholder-animate" x1="0%" y1="0%" x2="0%" y2="100%">
                                                                                            <stop offset="-1.17247" stopColor="#EEF4FC">
                                                                                                <animate attributeName="offset" values="-2; 1" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                            <stop offset="-0.672466" stopColor="rgba(232, 239, 250, 0)">
                                                                                                <animate attributeName="offset" values="-1.5; 1.5" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                            <stop offset="-0.172466" stopColor="#EEF4FC">
                                                                                                <animate attributeName="offset" values="-1; 2" dur="1.5s" repeatCount="indefinite"></animate>
                                                                                            </stop>
                                                                                        </linearGradient>
                                                                                        <linearGradient id="gradient-gallery-placeholder-static" x1="9.474" x2="9.474" y1="0" y2="17.596" gradientUnits="userSpaceOnUse" className="paint0_linear">
                                                                                            <stop stopColor="#EEF4FC"></stop>
                                                                                            <stop offset="1" stopColor="#E8EFFA" stopOpacity="0"></stop>
                                                                                        </linearGradient>
                                                                                    </defs>
                                                                                </svg>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="simplebar-placeholder" style={{ width: 'auto', height: '893px' }}></div>
                                </div>
                                <div className="simplebar-track simplebar-horizontal" style={{ visibility: "hidden" }}>
                                    <div className="simplebar-scrollbar simplebar-visible" style={{ width: '0px', display: 'none' }}></div>
                                </div>
                                <div className="simplebar-track simplebar-vertical" style={{ visibility: 'visible' }}>
                                    <div className="simplebar-scrollbar simplebar-visible" style={{ height: '818px', display: 'block', transform: 'translate3d(0px, 0px, 0px)' }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="viewer__gallery__footer">
                            <button onClick={() => setShowModal(true)} type="button" className="btn btn-gallery">
                                <div className="btn-gallery__inner">
                                    <div className="btn-gallery__text">
                                        Upload new scene
                                    </div>
                                    <div className="btn-gallery__icon">
                                        <svg viewBox="0 0 26 26" fill="none" className="vue-svg-icon vue-svg-icon--stroke" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M25 16.9991V22.3324C25 23.0396 24.719 23.7179 24.219 24.218C23.7189 24.7181 23.0406 24.9991 22.3333 24.9991H3.66667C2.95942 24.9991 2.28115 24.7181 1.78105 24.218C1.28095 23.7179 1 23.0396 1 22.3324V16.9991" stroke="inherit" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                            <path d="M6.33195 10.3333L12.9986 17M12.9986 17L19.6653 10.3333M12.9986 17L12.9982 1" stroke="inherit" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                        </svg>
                                    </div>
                                </div>
                            </button>
                            <input type="file" name="files[]" multiple="multiple" style={{ position: 'absolute', visibility: 'hidden', width: '0px', height: '0px' }} />
                            <input type="file" name="files[]" style={{ position: 'absolute', visibility: 'hidden', width: '0px', height: '0px' }} />
                        </div>
                    </div>
                </div>
                {showInitialView && <div data-v-223df8ef="" data-v-00d4bba1="" data-v-16bc3ddf="" class="viewer__gallery viewer-aside__item" data-click-outside-id="15">
                    <InitialView />
                </div>}
            </div>
        </>
    )
}

export default ViewerAside