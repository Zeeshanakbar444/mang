import { useState, useEffect } from 'react';
import api from '../lib/api';

const API_URL = '/'; // Base URL is handled by the api instance

export function useApi(endpoint) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await api.get(endpoint);
            // Robust result extraction:
            // 1. Check if response.data itself is an array
            // 2. Check if response.data.data is an array
            // 3. Look for any key in response.data that holds an array (e.g. { residents: [...] })
            let result = [];
            if (Array.isArray(response.data)) {
                result = response.data;
            } else if (response.data && typeof response.data === 'object') {
                if (Array.isArray(response.data.data)) {
                    result = response.data.data;
                } else {
                    // Try to find any property that is an array
                    const arrayKey = Object.keys(response.data).find(key => Array.isArray(response.data[key]));
                    if (arrayKey) {
                        result = response.data[arrayKey];
                    } else if (response.data.data !== undefined) {
                        // Fallback to .data if it exists but is not an array (e.g. a single object)
                        result = response.data.data;
                    } else {
                        // Final fallback to the whole response data
                        result = response.data;
                    }
                }
            }

            setData(result);
            console.log("API Response parsed result:", result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [endpoint]);

    const postData = async (payload) => {
        try {
            const response = await api.post(endpoint, payload);
            await fetchData();
            return response.data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    return { data, loading, error, postData, refresh: fetchData };
}
