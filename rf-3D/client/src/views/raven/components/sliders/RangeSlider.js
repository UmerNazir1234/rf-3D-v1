import React, { useState } from 'react';
import ReactSlider from 'react-slider';
// import './slider.css'; // Optional for styling

function RangeSlider({label,value,min,max,onChange}) {
  const [isEditing, setIsEditing] = useState(false);

  const displayValue = isEditing ? value : `${value}°`;

  const handleChange = (val) => {
    if (val === 0) {
      // Skip 0 if needed
      return;
    }
    onChange(val);
  };

  const handleInputChange = (e) => {
    const numeric = parseInt(e.target.value.replace(/[^\d-]/g, ''), 10);
    if (!isNaN(numeric) && numeric >= min && numeric <= max) {
      onChange(numeric === 0 ? 1 : numeric); // avoid 0 if needed
    }
  };

  return (
    <div data-v-00d4bba1="">
        <div data-v-ab165c30="" class="view-settings-slider__wrapper">
        <div data-v-ab165c30="" class="view-settings-slider__header">
            <p data-v-ab165c30="" class="view-settings-slider__header__title">
                {label}
            </p>
            <button data-v-ab165c30="" type="button" class="view-settings-slider__header__btn">
            Reset
            </button> 
        </div>
        <div data-v-ab165c30="" class="view-settings-slider__inner">
            <div data-v-ab165c30="" class="view-settings-slider__input">
                <div data-v-e5ecde3e="" data-v-ab165c30="" class="slider-input__wrapper">
                    <input data-v-e5ecde3e="" type="text" class="slider-input" 
                        value={displayValue}
                        onFocus={() => setIsEditing(true)}
                        onBlur={() => setIsEditing(false)}
                        onChange={handleInputChange}
                    />
                </div>
            </div>
            <div data-v-ab165c30="" class="view-settings-slider">
                <div data-v-ab165c30="" class="vue-slider vue-slider-ltr" style={{padding: '11.5px 0px', width: 'auto', height: '11px'}}>
                <ReactSlider
                    min={min}
                    max={max}
                    value={value}
                    onChange={(val) => handleChange(val)} // skip 0 if needed
                    step={1}
                    renderThumb={(props) => (
                        <div
                            {...props}
                            class="vue-slider-dot"
                            style={{
                                height: '23px',
                                width: '23px',
                                borderRadius: '50%',
                                cursor: 'grab',
                                top: '50%',
                                //   transition: 'left 0.3s',
                                transform: 'translateY(-50%)',
                                position: 'absolute',
                                ...props.style,
                            }}
                        ><div data-v-ab165c30="" class="vue-slider-dot-handle"></div></div>
                    )}
                    renderTrack={(props, state) => (
                        <div
                            {...props}
                            style={{
                                background: 'rgba(97, 123, 229, .2)',
                                height: '11px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                borderRadius: '8px',
                                position: 'absolute',
                                transitionProperty: 'width,height,left,right,top,bottom',
                                ...props.style,
                            }}
                        />
                    )}
                    trackClassName=""
                    thumbClassName="vue-slider-dot"
                    className=""
                />
                </div>
            </div>
        </div>
        </div>
    </div>
  );
}

export default RangeSlider;
