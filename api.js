
const BASE_URL = "http://localhost:8080";

async function sendRequest(endpoint, options = {}) {
    const response = await fetch(BASE_URL + endpoint, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "API request failed");
    }

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

export const api = {
    getAll: () =>
        sendRequest("/hostelwaterreport/Get"),

    create: (data) =>
        sendRequest("/hostelwaterreport/Post", {
            method: "POST",
            body: JSON.stringify(data)
        }),

    getById: (id) =>
        sendRequest(`/hostelwaterreport/GetById/${id}`),

    getByBlock: (blockName) =>
        sendRequest(
            `/hostelwaterreport/GetByBlockName/${encodeURIComponent(blockName)}`
        ),

    update: (id, data) =>
        sendRequest(`/hostelwaterreport/Put/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        }),

    remove: (id) =>
        sendRequest(`/hostelwaterreport/Delete/${id}`, {
            method: "DELETE"
        })
};
