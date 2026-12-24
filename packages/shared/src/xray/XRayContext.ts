import { createContext, useContext } from "react";

export interface XRayControls {
  on: boolean;
  toggle: (options?: { centered?: boolean }) => void;
}

export const XRayContext = createContext<XRayControls>({
  on: false,
  toggle: () => {},
});

export function useXRay() {
  return useContext(XRayContext);
}
