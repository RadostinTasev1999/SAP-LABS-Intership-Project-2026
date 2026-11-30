import { useEffect } from "react"

const API_URL = process.env.NEXT_PUBLIC_MARKET_PRICE

export const useCalculateOffer = (updateRecordOffer: (price: number, miles: string) => void, pickupLocation: string | undefined, deliveryLocation: string | undefined) => {

    
    

    useEffect(() => {

        const pickupZip = Number(pickupLocation?.split(" ").pop());
        const deliveryZip = Number(deliveryLocation?.split(" ").pop());

        if (!pickupZip || !deliveryZip) {
            return;
        }

        const calculateOffer = async(pickupZip: number,deliveryZip: number) => {

            try {
                const API_URL = process.env.NEXT_PUBLIC_MARKET_PRICE
                // https://carhauler247.com/api/public/v1
                if (!API_URL) {
                    throw new Error('Unable to retrieve API_URL from environment variable')
                }

                const query = `/quote?fromZip=${pickupZip}&toZip=${deliveryZip}&vehicleType=sedan`;
                const URL = `${API_URL}${query}`

                const response = await fetch(URL);
                const result = await response.json()

                console.log("Result is :", result)

                if (!result.success) {
                    throw new Error(`Error fetching API ${URL}`)
                }
                const price = result.quote.price;
                const miles = result.quote.distance;

                updateRecordOffer(price, miles)

                /*
                    {
    "success": true,
    "quote": {
        "price": 331,
        "distance": 284,
        "estimatedDays": "284 miles, 5 hours drive",
        "from": {
            "zip": 90210,
            "city": "Beverly Hills",
            "state": "CA"
        },
        "to": {
            "zip": 89101,
            "city": "Las Vegas",
            "state": "NV"
        },
        "vehicleType": "sedan",
        "carrier": "open",
        "operational": true
    }
}
                */

            } catch (error) {
                throw new Error('Error calculating quote price')
            }
        } 

        calculateOffer(pickupZip,deliveryZip)
       
    },[])
    
}