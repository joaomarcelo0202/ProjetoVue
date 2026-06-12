<template>
  <div class="card">
    <img :src="filme.imagem" :alt="filme.titulo" class="card-img" />
    <div class="card-body">
      <h3>{{ filme.titulo }}</h3>
      <p class="genero">{{ filme.genero }}</p>
      <button class="btn-detalhes" @click="$emit('ver-detalhes', filme)">
        Ver Detalhes
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CardFilme',
  props: {
    filme: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.card {
  background-color: #1f1f1f;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
}
.card-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}
.card-body {
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;
  gap: 0.5rem;
}
h3 {
  font-size: 1.1rem;
}
.genero {
  font-size: 0.85rem;
  color: #aaa;
}
.btn-detalhes {
  background-color: #e50914;
  color: white;
  border: none;
  padding: 0.6rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
.btn-detalhes:hover {
  background-color: #b80710;
}
</style>