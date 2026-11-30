import { useState } from "react"


export const useConfirmQuote = () => {

    // create confirmState for quote confirmation
    const [isConfirmed, setIsConfirmed] = useState(false)

    


    return {
        isConfirmed,
        setIsConfirmed
    }


}