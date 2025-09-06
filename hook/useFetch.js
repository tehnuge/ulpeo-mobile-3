import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetch = (sign, query) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const options = {
    method: 'GET',
    url: sign ? `https://www.ulpeo.com/api/more/${sign}`: 'https://www.ulpeo.com/api/card'
    // url: `https://jsearch.p.rapidapi.com/${endpoint}`,
    // headers: {
    //     'X-RapidAPI-Key': 'cd1050dcc2msh92116d5e6dfc9f0p1467aejsna42fca94f549',
    //     'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
    // },
    // params: { ...query},
    };

    const fetchData = async () => {
        setIsLoading(true);

        try {
            const response = await axios.request (options);
            setData(response.data);
            setIsLoading(false);
        } catch (error) {
            setError(error);
            alert(`There is an error in the network request to ${options.url}`)
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    const refetch = () => {
        setIsLoading(true);
        fetchData();
    }

    console.log("error:", error)

    return { data, isLoading, error, refetch};
}

export default useFetch;