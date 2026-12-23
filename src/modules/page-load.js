/*
  Qual o objetivo do page-load.js? 
    Vai ser usado para capturar o evento (carregamento de página) de quando a tela terminar de carregar os elementos.
*/

import { schedulesDay } from "./schedules/load.js"

// Capturando o evento de carregamento de conteúdo
document.addEventListener("DOMContentLoaded", function() {
  schedulesDay()
})