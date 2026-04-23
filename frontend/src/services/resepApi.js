import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api/resep',
})

export const getResep = async () => {
  const response = await api.get('/')
  return response.data
}

export const createResep = async (payload) => {
  const response = await api.post('/', payload)
  return response.data
}

export const updateResep = async (id, payload) => {
  const response = await api.patch(`/${id}`, payload)
  return response.data
}

export const deleteResep = async (id) => {
  const response = await api.delete(`/${id}`)
  return response.data
}
