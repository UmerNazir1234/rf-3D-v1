import React, { useRef, useState } from "react";
// import ReactQuill from 'react-quill'
// import 'react-quill/dist/quill.snow.css';

import SummernoteLite from "react-summernote-lite";

// to see the default props for SummernoteLite
import { DEFAULT_PROPS } from "react-summernote-lite";
import ImageGallery from "./ImageGallery";

function Editor({ placeholder, value, setValue, field }) {
  const [visible, setVisible] = useState(false);
  const noteRef = useRef();

  var HelloButton = function (context) {
    var ui = $.summernote.ui;

    // create button
    var button = ui.button({
      contents: '<i class="note-icon-picture"></i>',
      tooltip: "hello",
      click: function () {
        setVisible(true);
      },
    });

    return button.render(); // return button as jquery object
  };

  function handleChange(html) {
    console.log("ON change");
    setValue(field, html);
  }

  function updateImageSelection(value) {
    console.log("Image", value);
    noteRef.current.summernote("insertImage", value.src);
  }

  return (
    <>
      <ImageGallery
        visible={visible}
        setVisible={setVisible}
        updateImageSelection={updateImageSelection}
      />
      <SummernoteLite
        ref={noteRef}
        defaultCodeValue={value}
        placeholder={placeholder}
        tabsize={2}
        height={350 || "50vh"}
        dialogsInBody={true}
        blockquoteBreakingLevel={0}
        toolbar={[
          ["style", ["style"]],
          [
            "font",
            [
              "bold",
              "underline",
              "clear",
              "strikethrough",
              "superscript",
              "subscript",
            ],
          ],
          ["fontsize", ["fontsize"]],
          ["fontname", ["fontname"]],
          ["color", ["color"]],
          ["para", ["ul", "ol", "paragraph"]],
          ["table", ["table"]],
          ["insert", ["link", "video", "hr"]],
          ["view", ["fullscreen", "codeview", "help"]],
          ["mybutton", ["hello"]],
        ]}
        fontSizes={[
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
          "32",
          "34",
          "36",
          "48",
          "64",
          "82",
        ]}
        buttons={{
          hello: HelloButton,
        }}
        fontNames={[
          "Arial",
          "Courier New",
          "Dosis",
          "sans-serif",
          "Playfair Display",
          "Poppins",
          "Georgia",
          "Verdana",
          "e.t.c...",
        ]}
        fontNamesIgnoreCheck={["Playfair Display", "Poppins", "Dosis"]}
        callbacks={{
          onImageUpload: function (files) {
            setImageFiles(files);
          },
          onChange: function (e) {
            handleChange(e);
          },
          onKeyup: function (e) {},
          onKeyDown: function (e) {},
          onPaste: function (e) {},
        }}
      />
    </>
  );
}

export default Editor;
