import React,{useRef, useState} from 'react'
// import ReactQuill from 'react-quill'
// import 'react-quill/dist/quill.snow.css';

import SummernoteLite from "react-summernote-lite";

// to see the default props for SummernoteLite
import { DEFAULT_PROPS } from "react-summernote-lite";

function SimpleEditor({placeholder, value,setValue,settingId=null}) {

  const [newVal,setNewVal] = useState(value)
  const noteRef = useRef();


  function handleChange (html) {
    setNewVal(html)
    if(settingId){
      setValue(settingId,html)
    }else{
      setValue(html)
    }
  }

  return (
    <>
        <SummernoteLite
        ref={noteRef}
        defaultCodeValue={newVal}
        placeholder={placeholder}
        tabsize={2}
        height={350 || "50vh"}
        dialogsInBody={false}
        blockquoteBreakingLevel={0}
        toolbar={[
            ['style', ['style']],
            ['font', ['bold', 'underline', 'clear', 'strikethrough', 'superscript', 'subscript']],
            ['fontsize', ['fontsize']],
            ['color', ['color']],
            ['para', ['ul', 'ol', 'paragraph']],
            ['table', ['table']],
            ['insert', ['link', 'hr']],
            ['view', ['fullscreen', 'codeview', 'help']]
        ]}
        fontNames={[
          "Arial",
          "Courier New",
          "Dosis",
          "sans-serif",
          "Playfair Display",
          "Poppins",
          "Georgia",
          "Verdana",
          "e.t.c..."
        ]}
        fontNamesIgnoreCheck={['Playfair Display','Poppins','Dosis']}
        callbacks={{
          onChange: function(e){
            handleChange(e)
          },
          onKeyup: function (e){},
          onKeyDown: function (e){},
          onPaste: function (e){}
        }}

      />
      </>   
  )
}

export default SimpleEditor