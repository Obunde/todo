<template>
  <div>
    <h1>todo list</h1>

    <!-- todo input form -->
    <form @submit.prevent="addTodo()">
      <el-input placeholder="todo" v-model="todo"></el-input>
    </form>

    <el-row :gutter="12">

      <!-- todo display area -->
      <TodoItem 
        v-for="(todo, index) in todos"
        :key="'todo-' + index"
        :todo="todo"
        :index="index"
        @remove-todo-issue="removeTodo(index)"
      />

      <!-- Issue Display Area -->
      <TodoItem 
        v-for="(issue, index) in issues"
        :key="'issue-' + issue.id"
        :todo="issue.title"
        :index="index"
        @remove-todo-issue="closeIssue(index)"
      />

    </el-row>
  </div>
</template>

<script>
import axios from 'axios';
import TodoItem from '@/components/TodoItem';

const client = axios.create({
  baseURL: "https://api.github.com/repos/Obunde/vue-sample/",
  headers: {
    // Required for modifying issues
    Authorization: `token ${process.env.VUE_APP_GITHUB_TOKEN}`,
    'Accept': "application/vnd.github.v3+json",
    "Content-Type": "application/json",
  },
});

export default {
  name: 'TodosIssues',

  components: {
    TodoItem,
  },

  data() {
    return {
      todo: "",
      todos: [],
      issues: [],
    };
  },

  methods: {

    addTodo() {
      if (this.todo.trim() !== "") {
        this.todos.push(this.todo);
        this.todo = "";
      }
    },

    removeTodo(index) {
      this.todos.splice(index, 1);
    },

    closeIssue(index) {
      const target = this.issues[index];

      client
        .patch(`/issues/${target.number}`, {
          state: "closed",
        })
        .then(() => {
          this.issues.splice(index, 1);
        })
        .catch((err) => {
          console.error("PATCH ERROR:", err.response?.status, err.response?.data);
        });
    },
    reopenIssues()  {
      this.issues.forEach(issue => {
        if (issue.state === "closed") {
          client
            .patch(`/issues/${issue.number}`, { state: "open" })
            .then(() => {
              console.log(`Reopened issue #${issue.number}`);
            })
            .catch(err => {
              console.error(`Reopen ERROR for #${issue.number}:`, err.response?.status, err.response?.data);
            });
        }
      });
    },
    
    getIssues() {
      client
        .get("/issues")
        .then((res) => {
          this.issues = res.data;

          this.reopenIssues();
        })
        .catch((err) => {
          console.error("GET ERROR:", err);
        });
    },

  },

  created() {
    this.getIssues();
    
  },
};
</script>
