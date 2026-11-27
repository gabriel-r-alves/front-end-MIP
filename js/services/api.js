// temp
export function getApiUrl() {
    return 'http://10.18.7.113:8000/'
}

// Função genérica auxiliar para evitar repetição de código no fetch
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
        // Tenta extrair a mensagem de erro da API se houver
        let errorDetails = '';
        try {
            errorDetails = await response.text();
        } catch (e) {
            // ignora se não conseguir ler o texto
        }
        throw new Error(`Erro na requisição (${response.status}): ${errorDetails || response.statusText}`);
    }

    // Se a resposta for 204 No Content, não tenta converter para JSON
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

