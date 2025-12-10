<template>
  <div id="app">
    <el-menu id="nav" 
      mode="horizontal" 
      background-color="#ffffff"
      text-color="#000000"
      active-text-color="#00aa00"
      :default-active="activeIndex"
      class="custom-menu"
    >
      <router-link to="/">
        Home
      </router-link>
      |
      <!-- Removed '/about' link and added '/todo-list' link -->
      <router-link to="/todo-list">
        TodoList
      </router-link>
      |
      <router-link to="/issue-list">
        IssueList
      </router-link>
      |
       <router-link to="/todos-issues">
        TodosIssues
      </router-link>
    </el-menu>
    <router-view>
    </router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
  components: {
   
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
