import { useAreasApi as useAreasApiClient } from "../core/apiClient.js";

export function useAreasApi() {
  const client = useAreasApiClient();
  const basePath = "/area"; // TODO: change to your actual path

  return {
    getAreas: () => client.get(basePath),
    getAreaById: (id) => client.get(`${basePath}/${id}`),
    createArea: (payload) => client.post(basePath, payload),
    updateArea: (id, payload) => client.put(`${basePath}/${id}`, payload),
    deleteArea: (id) => client.delete(`${basePath}/${id}`)
  };
}
