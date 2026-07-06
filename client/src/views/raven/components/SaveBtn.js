import React, { useContext, useState } from 'react'
import { AppContext } from 'src/context/app/appContext';
import mernDashApi from 'src/helpers/apiUtils';

function SaveBtn() {

    const {state,setNotification,changeIsDirty} = useContext(AppContext)
    const {title,id,isDirty} = state;
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveRaven = async function(){
        if(!window.rfa?.viewer) return;
        if(!id) {
            setNotification(true,'Unable to save right now.');
            return;
        }

        setIsSaving(true);
        try {
            const configs = window.rfa.viewer.getConfig();
            const data = {
                title,
                default: configs.default,
                scenes : window.rfa.getScenes(),
            }

            await mernDashApi.post('/api/raven/update/'+id,data)
            changeIsDirty(false)
            setNotification(false,'Saved successfully!')

            const pendingRavenId = window.localStorage.getItem('pendingRavenId');
            if(pendingRavenId === id){
                window.localStorage.removeItem('pendingRavenId');
                window.location.assign('/dashboard');
            }
        } catch (error) {
            const message = error?.response?.data?.message || error?.message || 'Unable to save right now.';
            setNotification(true,message)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="viewer__main__header__item viewer__main__header__item--raven_feature_toggles">
            <div data-id="change-initial-view-btn" onClick={handleSaveRaven} 
                className={`save-btn viewer__main__header__item ${isDirty && !isSaving ? '':' save-btn--disabled'}`}>
                <div className="save-btn__text text-truncate">
                    <span className="text-truncate">{isSaving ? 'Saving...' : 'Save'}</span>
                </div>
                <div style={{position: 'absolute', overflow: 'hidden', width: '0px', height: '0px'}}></div>
            </div>
        </div>
    )
}

export default SaveBtn