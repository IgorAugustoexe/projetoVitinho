"use client";

import { useServerInsertedHTML } from "next/navigation";
import { type PropsWithChildren, useState } from "react";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";
import { GlobalStyles } from "./GlobalStyles";

export function StyledComponentsRegistry({ children }: PropsWithChildren) {
  const [sheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return <>{styles}</>;
  });

  const content = <><GlobalStyles />{children}</>;
  return typeof window === "undefined"
    ? <StyleSheetManager sheet={sheet.instance}>{content}</StyleSheetManager>
    : content;
}
