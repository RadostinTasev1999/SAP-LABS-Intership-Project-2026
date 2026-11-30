import { ChangeEvent, useState } from "react"

export const useEventHandling = (updateRecordOffer: () => void, updateRecordData: (props: {field: string, inputValue: string}) => void) => {

    // state for conditionally showind edit input fields
    const [showEdit, setShowEdit] = useState(false);
    // event handler for onClick event
    const handleEdit = (e: MouseEvent<HTMLButtonElement>) => {
        
        setShowEdit(true)
    }


    // event handler for onChange events
    const handleRadioChange = (e: ChangeEvent<HTMLInputElement>) => {

        const field = e.target.name;
        const inputValue = e.target.value

        
            console.log('Updated input:', {
                        field: field,
                        inputValue: inputValue
                    })
        switch (field) {
            case 'vehicle_condition_secondary':
            //    update record state
            updateRecordData(
                {
                    field: field,
                    inputValue: inputValue
                }
            )
                break;

            case 'vehicle_condition_primary':
            //    update record state
            updateRecordData(
                {
                    field: field,
                    inputValue: inputValue
                }
            )
                break;

            case 'trailer-open':
                // update record state
                updateRecordData(
                    {
                        field: field,
                        inputValue: inputValue
                    }
                )
                break;

            case 'trailer-enclosed':
                // update recordState
                updateRecordData(
                    {
                        field: field,
                        inputValue: inputValue
                    }
                )
                break;
        
            default:
                break;
        }

        console.log(`Field: ${field}`)
    }

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {

        
        const input_field = e.target.name;
        const input_value = e.target.value

        console.log(
            {
                field: input_field,
                inputValue: input_value
            }
        )

        /*
            {
                "field": "phone",
                "inputValue": "(555) 321-2232s"
            }
        */

        switch (input_field) {
            case 'email':
                // update record state
                updateRecordData(
                    { 
                        field: input_field,
                        inputValue: input_value 
                    }
                )
                
                break;

            case 'phone':
                // update record state
                updateRecordData(
                    {
                        field: input_field,
                        inputValue: input_value
                    }
                )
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