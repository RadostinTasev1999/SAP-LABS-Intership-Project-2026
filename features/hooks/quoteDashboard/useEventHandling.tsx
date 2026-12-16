import { ChangeEvent, useState } from "react"
import { ResetInputAction } from '@/lib/definitions'

export const useEventHandling = (
    updateRecordOffer: () => void,
    updateRecordData: (props: {field: string, inputValue: string}) => void,
    clearInputErrors: (action: ResetInputAction) => void,
    updateButtonState: (state: boolean) => void
    ) => {

    // state for conditionally showind edit input fields
    const [showEdit, setShowEdit] = useState(false);
    // event handler for onClick event
    const handleEdit = (e: MouseEvent<HTMLButtonElement>) => {
        
        setShowEdit(true)
    }


    // event handler for onChange events
    const handleRadioChange = (e: ChangeEvent<HTMLInputElement>) => {

        const field = e.target.name; // trailer-open
        const inputValue = e.target.value // open

        switch (field) {
            case 'vehicle_condition_secondary':
            //    update record state
            updateRecordData(
                {
                    field: field, // vehicle_condition_secondary
                    inputValue: inputValue // non-running
                }
            )
                break;

            case 'vehicle_condition_primary':
            //    update record state
            updateRecordData(
                {
                    field: field, // vehicle_condition_primary
                    inputValue: inputValue // running
                }
            )
                break;

            case 'trailer-open':
                // update record state
                updateRecordData(
                    {
                        field: field, // trailer-open
                        inputValue: inputValue // open
                    }
                )
                break;

            case 'trailer-enclosed':
                // update recordState
                updateRecordData(
                    {
                        field: field, // trailer-enclosed
                        inputValue: inputValue // enclosed
                    }
                )
                break;
        
            default:
                break;
        }

        console.log(`Field: ${field}`)
    }

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {

        
        const input_field = e.target.name; // phone
        const input_value = e.target.value // input value

        switch (input_field) {
            case 'email':
                // update record state
                updateRecordData(
                    { 
                        field: input_field, // email
                        inputValue: input_value // value
                    }
                )
                // clear field errors
                clearInputErrors({type: 'RESET_EMAIL', field: 'emailError', value: ''})
                // enable submit button
                updateButtonState(false)
                break;

            case 'phone':
                // update record state
                updateRecordData(
                    {
                        field: input_field, // phone
                        inputValue: input_value
                    }
                )
                // clear input errors
                clearInputErrors({ type: 'RESET_PHONE', field: 'phoneError', value: ''})
                // enable submit button
                updateButtonState(false)
                break;
        
            default:
                break;
        }

    }

    return {
        showEdit,
        setShowEdit,
        handleEdit,
        handleRadioChange,
        handleInputChange
    }
}