import { useEffect, useState } from "react";
// call api
// https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json
function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`) // req for api
        .then(res => res.json()) // convert data into json format
        .then(res => setData(res[currency])) // store in useState 
    }, [currency]); // dependency array
    return data

}
export default useCurrencyInfo
