import { createContext } from "react";

type PortalContext = {
    updatePortalState: (e: MouseEvent<HTMLButtonElement>) => void
}

const PortalContext = createContext<PortalContext>({});


export default PortalContext