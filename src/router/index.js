import Vue from 'vue'
import Router from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TodoList from '../views/TodoList.vue'
import IssueList from '../views/IssueList.vue'
import TodosIssues from '../views/TodosIssues.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/todo-list', name: 'TodoList', component: TodoList },
    {path: '/issue-list', name: 'IssueList', component: IssueList},
    {path: '/todos-issues', name: 'TodosIssues', component: TodosIssues}
  ]
})
