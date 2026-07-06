import React from 'react'
import CreatableSelect from 'react-select/creatable'

function SearchableSelect({options,value,onChangeHandler,type,placeholder='Select'}) {

      const createOption = (label) => ({
        label,
        value: label,
      });

      const handleCreateOption = function(option){
        const newOption = createOption(option)
        onChangeHandler(type,newOption,true)
      }

      const handleChange = function(selected){        
        onChangeHandler(type,selected.value)
      }
    
      return (
        <CreatableSelect
            className="selectOptionsCustom"
            name="city"
            placeholder={placeholder}
            options={options}
            value={options.filter((item)=>item.value === value)}
            onChange={handleChange}
            onCreateOption={handleCreateOption}
            isClearable={true}
        />
      )
}

export default SearchableSelect