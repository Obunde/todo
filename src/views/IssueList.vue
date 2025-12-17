<template>
  <div>
    <h1>
      issue list
    </h1>
    <el-button @click="getIssues" type="success">
      Get Issue
    </el-button>

    <el-row :gutter="12">
      <!-- Code 1 -->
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
  import axios from 'axios'; // --1

  const client = axios.create({
    baseURL: 'https://api.github.com/repos/Obunde/vue-sample/',
    headers: {
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type':'application/json',
        // Add the following
        'Authorization': `token ${process.env.VUE_APP_GITHUB_TOKEN}` 
    },
  });

    export default {
        name: 'IssueList',

        components: {
          TodoItem: () => import('@/components/TodoItem.vue'),
        },

        data() {
        return {
            issues: []
        }
        },
        methods: {
          getIssues() {
              client.get('/issues?state=all') // --2
                  .then((res) => {
                      this.issues = res.data;
                      this.reopenIssues();
              })
              .catch((err) => {
              console.error('GET ERROR:', err);
          });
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
        created() {
          this.getIssues();
        }
    }
    }
</script>