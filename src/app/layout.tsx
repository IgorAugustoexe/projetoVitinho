import "@fontsource-variable/archivo";
import "@fontsource-variable/archivo/wght-italic.css";
import "@fontsource-variable/geologica";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StyledComponentsRegistry } from "@/shared/styles/StyledComponentsRegistry";

export const metadata: Metadata = {
  title: { default: "Aernas · Personagens", template: "%s · Aernas" },
  description: "Explore os personagens do bestiário de Aernas",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
