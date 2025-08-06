import { useMediaQuery } from "react-responsive";

export const useScreenType = () => {
    const is3Cols = useMediaQuery({ minWidth: 1436 });
    const is2Cols = useMediaQuery({ minWidth: 1365 });
    const is1Cols = useMediaQuery({ minWidth: 1200 });

    if (is3Cols) {
        return "3-cols";
    }

    if (is2Cols) {
        return "2-cols";
    }

    if (is1Cols) {
        return "1-cols";
    }
    
    return "fullscreen";
};
