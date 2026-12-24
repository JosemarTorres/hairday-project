/*
  Qual o objetivo do load.js? 
    Vai ser usado para carregar o agendamento do dia, baseado no dia atual.
*/
import { hoursLoad } from "../form/hours-load.js";

// Seleciona o input de data.
const selectedDate = document.getElementById("date")

export function schedulesDay() {

  // Obtém a data do input 
 const date = selectedDate.value 
 
  // Renderiza as horas disponíveis
  hoursLoad({date})
}