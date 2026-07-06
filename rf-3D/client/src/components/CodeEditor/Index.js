import React, { Fragment, useEffect } from "react";
import Editor from "react-simple-code-editor";
import Highlight, { defaultProps } from "prism-react-renderer";
import theme from "prism-react-renderer/themes/github";

import { useInput } from "./Hooks";

const styles = {
  editor: {
    width: "100%",
    display: "inline-flex"
  },
  lineNo: {
    fontFamily: '"Dank Mono", "Fira Code", monospace',
    lineHeight: "1em"
  },
  editorBox: {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: '"Dank Mono", "Fira Code", monospace',
    ...theme.plain
  },
  preLine: {
    textAlign: "right",
    margin: "0.2em 0",
    padding: "0.5em"
  }
};

export default ({value,handleChangeValue,settingId=null}) => {

  const textInput = useInput(value);

  const highlight = () => (
    <Highlight
      {...defaultProps}
      theme={theme}
      code={textInput.value}
      language="jsx"
    >
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <Fragment>
          {tokens.map((line, i) => (
            <div {...getLineProps({ line, key: i })}>
              {line.map((token, key) => (
                <span {...getTokenProps({ token, key })} />
              ))}
            </div>
          ))}
        </Fragment>
      )}
    </Highlight>
  );

  const LineNumbers = () => {
    return (
      <Highlight
        {...defaultProps}
        theme={theme}
        code={textInput.value}
        language="md"
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <div style={styles.preLine}>
            {tokens.map((line, i) => (
              <div {...getLineProps({ line, key: i })}>
                <span style={styles.lineNo}>{i + 1}</span>
              </div>
            ))}
          </div>
        )}
      </Highlight>
    );
  };

  useEffect(()=>{
    textInput.setValue(value)
  },[value])

  return (
    <div style={styles.root}>
      <div style={styles.editor}>
        {!settingId && <LineNumbers style={styles.lines} />}
        <Editor
          value={textInput.value}
          onValueChange={(text) => {
            settingId ? handleChangeValue(settingId,text) : handleChangeValue(text);
            textInput.setValue(text);
          }}
          highlight={highlight}
          padding={10}
          style={styles.editorBox}
        />
      </div>
    </div>
  );
};
