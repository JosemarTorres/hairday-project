import { apiConfig } from "./api-config.js";

export async function scheduleNew({ id, name, when }) {
  
  // Os erros são tratados pelo try/catch de quem chama (submit.js).
  const response = await fetch(`${apiConfig.baseURL}/schedules`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ id, name, when })
  })

  if (!response.ok) {
    throw new Error(`Erro ao agendar: ${response.status}`)
  }

  alert("Agendamento realizado com sucesso!")
}