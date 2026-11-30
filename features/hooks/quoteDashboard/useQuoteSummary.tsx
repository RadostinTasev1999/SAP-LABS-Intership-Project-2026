import { useState } from "react"

export const useQuoteSummary = () => {

    // vehicle condition types
    const primaryCondition = 'running';
    const secondaryCondition = 'non-running'
    // vehicle trailer type
    const trailerOpen = 'open';
    const trailerClosed = 'enclosed'

    // state for input errors
   
    // state for submit button
    const [isDisabled, setIsDisabled] = useState(false);

    const updateButtonState = (state: boolean) => {

        setIsDisabled(state)

    }

    return {
        primaryCondition,
        secondaryCondition,
        trailerOpen,
        trailerClosed,
        isDisabled,
        setIsDisabled,
        updateButtonState
    }

}