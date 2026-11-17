import { CloseIcon } from "@/components/icons/CloseIcon";
import { IconButton, IconButtonLink } from "@/components/ui/IconButton";
import { overlayAnchor } from "./overlay/contract";

/** Back to the home, for the standalone project page. */
export function BackLink() {
  return (
    <IconButtonLink href="/" aria-label="Back to home" {...overlayAnchor("back")}>
      <CloseIcon />
    </IconButtonLink>
  );
}

/** Close button for the overlay: closes it (animating back into the card). */
export function BackButton({
  onClick,
}: {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <IconButton aria-label="Close" {...overlayAnchor("back")} onClick={onClick}>
      <CloseIcon />
    </IconButton>
  );
}
