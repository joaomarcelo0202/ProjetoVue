<template>
  <div id="app">
  
    <nav class="navbar">
      <div class="logo">Cine SHOOWWWWWW</div>
      <div class="nav-links">
        <RouterLink to="/" class="nav-item">Início</RouterLink>
        <RouterLink to="/sobre" class="nav-item">Sobre o Projeto</RouterLink>
      </div>
    </nav>

    <main class="main-content">
      <RouterView />
    </main>

  
    <footer class="footer">
  
    </footer>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', sans-serif;
}
body {
  background-color: #141414;
  color: #ffffff;
}
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #000000;
  border-bottom: 2px solid #e50914;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #e50914;
}
.nav-links {
  display: flex;
  gap: 1.5rem;
}
.nav-item {
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
}
.nav-item:hover, .router-link-active {
  color: #e50914;
}
.main-content {
  flex: 1;
  padding: 2rem;
}
.footer {
  text-align: center;
  padding: 1rem;
  background-color: #000000;
  font-size: 0.9rem;
  color: #666;
}
@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>