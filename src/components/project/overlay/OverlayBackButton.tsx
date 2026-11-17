"use client";

import { BackButton } from "../BackButton";
import { useOverlay } from "./OverlayContext";

export function OverlayBackButton() {
  const { close } = useOverlay();
  return (
    <BackButton
      onClick={(event) => {
        // Stay at rest size while the project closes (see IconButton).
        event.currentTarget.dataset.settled = "";
        close();
      }}
    />
  );
}
