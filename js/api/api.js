// temp
export function getApiUrl() {
    return 'http://10.18.7.85:8000/'
}

async function requestApi(path, options = {}) {
    const url = getApiUrl() + path;
    
    const defaultHeaders = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    const response = await fetch(url, {
        ...options,
        headers: defaultHeaders,
    });

    if (!response.ok) {
        let errorDetails = '';
        try {
            errorDetails = await response.text();
        } catch (e) {
            
        }
        throw new Error(`Erro na requisição (${response.status}): ${errorDetails || response.statusText}`);
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}


export async function fetchDataApi(path) {
    try {
        return await requestApi(path, { method: 'GET' });
    } catch (erro) {
        console.error("Erro no GET:", erro);
        throw erro;
    }
}


export async function postDataApi(path, objectData) {
    console.log(objectData)
    try {
        return await requestApi(path, {
            method: 'POST',
            body: JSON.stringify(objectData),
        });
    } catch (erro) {
        console.error("Erro no POST:", erro);
        throw erro;
    }
}


export async function patchDataApi(path, objectData) {
    try {
        return await requestApi(path, {
            method: 'PATCH',
            body: JSON.stringify(objectData),
        });
    } catch (erro) {
        console.error("Erro no PATCH:", erro);
        throw erro;
    }
}


export async function deleteDataApi(path, objectData = null) {
    try {
        const options = { method: 'DELETE' };
        if (objectData) {
            options.body = JSON.stringify(objectData);
        }
        return await requestApi(path, options);
    } catch (erro) {
        console.error("Erro no DELETE:", erro);
        throw erro;
    }
}

