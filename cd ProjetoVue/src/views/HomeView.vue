<template>
  <div class="home">
    <header class="home-header">
      <h2>Nosso Catálogo</h2>

      <input 
        type="text" 
        v-model="busca" 
        placeholder="Digite o nome de um filme ou gênero..." 
        class="search-bar"
      />
    </header>

    <div class="grid-filmes" v-if="filmesFiltrados.length > 0">
      <CardFilme 
        v-for="filme in filmesFiltrados" 
        :key="filme.id" 
        :filme="filme"
        @ver-detalhes="abrirModal"
      />
    </div>
    <p v-else class="erro-busca">Nenhum filme encontrado para a sua busca. </p>

    <div class="modal-overlay" v-if="modalAberto" @click.self="fecharModal">
      <div class="modal-content">
        <button class="close-btn" @click="fecharModal">&times;</button>
        <div class="modal-layout">
          <img :src="filmeSelecionado.imagem" :alt="filmeSelecionado.titulo" class="modal-img">
          <div class="modal-info">
            <h2>{{ filmeSelecionado.titulo }}</h2>
            <p class="modal-genero"><strong>Gênero:</strong> {{ filmeSelecionado.genero }}</p>
            <p class="modal-sinopse"><strong>Sinopse:</strong> {{ filmeSelecionado.sinopse }}</p>
            <p class="modal-ano"><strong>Ano de Lançamento:</strong> {{ filmeSelecionado.ano }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CardFilme from '../components/CardFilme.vue'

export default {
  name: 'HomeView',
  components: {
    CardFilme
  },
  data() {
    return {
      busca: '',
      modalAberto: false,
      filmeSelecionado: null,
      listaFilmes: [
        {
          id: 1,
          titulo: "Crepúsculo",
          genero: "Romance/Fantasia ",
          ano: 2008,
          imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw18Bpi4I9kMrt1pmhrVkBcWJ4hzS0UAcT_Q&s",
          sinopse: "A estudante Bella Swan conhece Edward Cullen, um belo, mas misterioso adolescente. Edward é um vampiro, cuja família não bebe sangue, e Bella, longe de ficar assustada, se envolve em um romance perigoso com sua alma gêmea imortal."
        },
        {
          id: 2,
          titulo: "Os Carrinhos - A Grande Corrida",
          genero: "Aventura/Animação ",
          ano: 2006,
          imagem: "https://m.media-amazon.com/images/S/pv-target-images/e88b46771264a2a3763e28c9af3887fcba4312d1d77b7d547e226fc522168f65.jpg",
          sinopse: "Aqueçam seus motores e preparem-se para conhecer Rodópolis, uma cidade onde os carros falam e pensam como gente. Tudo nesse lugar gira em torno da velocidade, e todo mundo só pensa em corridas. Tonny trabalha numa companhia de entregas da cidade e é um dos maiores fãs do automobilismo. Seus dois grandes sonhos são se tornar um corredor profissional e conquistar o coração da sobrinha do patrão"
        },
        {
          id: 3,
          titulo: "A Viagem de Chihiro",
          genero: "Animação / Fantasia",
          ano: 2001,
          imagem: "https://br.web.img3.acsta.net/pictures/210/527/21052756_20131024195513383.jpg",
          sinopse: "Chihiro muda-se para uma nova cidade com seus pais. No caminho, seu pai decide pegar um atalho que os leva a um mundo espiritual secreto."
        },
        {
          id: 4,
          titulo: "Ursinho da Pesada",
          genero: "Ação/Comédia ",
          ano: 2008,
          imagem: "https://m.media-amazon.com/images/M/MV5BZTllMDQ3NjQtYjJkOS00NDBjLWJjMDctNjBkNDg3NjI0YTdiXkEyXkFqcGc@._V1_.jpg",
          sinopse: "Pancada é um faxineiro que trabalha no Bear Bar Box e seu maior sonho é estrelar um espetáculo de dança. Quando finalmente consegue dar asas à sua fantasia, seus planos mudam por uma brilhante ideia."
        }
      ]
    }
  },
  computed: {
    filmesFiltrados() {
      return this.listaFilmes.filter(filme => {
        return filme.titulo.toLowerCase().includes(this.busca.toLowerCase()) || 
               filme.genero.toLowerCase().includes(this.busca.toLowerCase());
      });
    }
  },
  methods: {
    abrirModal(filme) {
      this.filmeSelecionado = filme;
      this.modalAberto = true;
    },
    fecharModal() {
      this.modalAberto = false;
      this.filmeSelecionado = null;
    }
  }
}
</script>

<style scoped>
.home-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.search-bar {
  padding: 0.6rem 1rem;
  width: 300px;
  border-radius: 20px;
  border: 1px solid #444;
  background-color: #222;
  color: white;
  outline: none;
}
.search-bar:focus {
  border-color: #e50914;
}
.grid-filmes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
}
.erro-busca {
  text-align: center;
  color: #aaa;
  margin-top: 3rem;
}
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}
.modal-content {
  background: #181818;
  padding: 2rem;
  border-radius: 8px;
  max-width: 600px;
  width: 100%;
  position: relative;
}
.close-btn {
  position: absolute;
  top: 10px;
  right: 15px;
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
}
.modal-layout {
  display: flex;
  gap: 1.5rem;
}
.modal-img {
  width: 150px;
  height: 220px;
  object-fit: cover;
  border-radius: 4px;
}
.modal-info {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.modal-genero {
  color: #e50914;
  font-size: 0.9rem;
}
.modal-sinopse {
  color: #ccc;
  line-height: 1.4;
}
@media (max-width: 600px) {
  .home-header { flex-direction: column; align-items: stretch; }
  .search-bar { width: 100%; }
  .modal-layout { flex-direction: column; align-items: center; text-align: center; }
}
</style>