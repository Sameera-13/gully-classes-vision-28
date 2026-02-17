export const getApiUrl = (endpoint: string) => {
    const baseUrl = import.meta.env.VITE_API_URL || "";
    // If baseUrl ends with /, remove it
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    // If endpoint doesn't start with /, add it
    const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

    return `${cleanBaseUrl}${cleanEndpoint}`;
};
