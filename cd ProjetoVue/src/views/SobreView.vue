<template>
  <div class="sobre-container">
    <h2>Sobre o Projeto</h2>
    <p class="descricao">
      Projeto realizado pelos Alunos:
    </p>

    <div class="grupo-section">
      <h3>Integrantes do Grupo</h3>
      <ul class="integrantes-lista">
        <li> Camila Vujanski</li>
        <li> Joao Marcelo</li>
        <li> Leticia Borges</li>
        <li> Rhauan Dmengeon</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.sobre-container {
  max-width: 800px;
  margin: 0 auto;
  background-color: #1f1f1f;
  padding: 2rem;
  border-radius: 8px;
}
h2 {
  color: #e50914;
  margin-bottom: 1rem;
}
.descricao {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #ddd;
  margin-bottom: 2rem;
}
.grupo-section h3 {
  margin-bottom: 1rem;
  border-bottom: 1px solid #444;
  padding-bottom: 0.5rem;
}
.integrantes-lista {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.integrantes-lista li {
  background-color: #282828;
  padding: 0.8rem 1rem;
  border-radius: 4px;
}
</style>