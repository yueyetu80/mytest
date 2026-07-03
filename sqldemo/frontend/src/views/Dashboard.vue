<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <h1>用户管理系统</h1>
      <div class="user-info">
        <span>欢迎, {{ currentUser?.username }}</span>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </header>
    
    <main class="dashboard-main">
      <div class="card">
        <h2>用户列表</h2>
        <button class="add-btn" @click="showAddModal = true">添加用户</button>
        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>用户名</th>
              <th>密码</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.uid">
              <td>{{ user.uid }}</td>
              <td>{{ user.username }}</td>
              <td>{{ user.password }}</td>
              <td>
                <button class="edit-btn" @click="editUser(user)">编辑</button>
                <button class="delete-btn" @click="deleteUser(user.uid)">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
    
    <div v-if="showAddModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal">
        <h3>{{ editingUser ? '编辑用户' : '添加用户' }}</h3>
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label>用户名</label>
            <input 
              type="text" 
              v-model="form.username" 
              placeholder="请输入用户名"
              required
            />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input 
              type="password" 
              v-model="form.password" 
              placeholder="请输入密码"
              required
            />
          </div>
          <div class="modal-actions">
            <button type="button" class="cancel-btn" @click="closeModal">取消</button>
            <button type="submit" class="submit-btn">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <div v-if="message" class="message" :class="{ success: !isError, error: isError }">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()
const users = ref([])
const showAddModal = ref(false)
const editingUser = ref(null)
const message = ref('')
const isError = ref(false)

const currentUser = ref(JSON.parse(localStorage.getItem('user') || 'null'))

const form = reactive({
  username: '',
  password: ''
})

onMounted(() => {
  if (!currentUser.value) {
    router.push('/')
    return
  }
  fetchUsers()
})

const fetchUsers = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/users')
    users.value = response.data
  } catch (error) {
    console.error(error)
  }
}

const handleLogout = () => {
  localStorage.removeItem('user')
  router.push('/')
}

const editUser = (user) => {
  editingUser.value = user
  form.username = user.username
  form.password = user.password
  showAddModal.value = true
}

const deleteUser = async (uid) => {
  if (!confirm('确定要删除该用户吗？')) return
  
  try {
    await axios.delete(`http://localhost:3000/api/users/${uid}`)
    showMessage('删除成功', false)
    fetchUsers()
  } catch (error) {
    showMessage('删除失败', true)
    console.error(error)
  }
}

const handleSubmit = async () => {
  try {
    if (editingUser.value) {
      await axios.put(`http://localhost:3000/api/users/${editingUser.value.uid}`, {
        username: form.username,
        password: form.password
      })
      showMessage('更新成功', false)
    } else {
      await axios.post('http://localhost:3000/api/users', {
        username: form.username,
        password: form.password
      })
      showMessage('添加成功', false)
    }
    closeModal()
    fetchUsers()
  } catch (error) {
    showMessage('操作失败', true)
    console.error(error)
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingUser.value = null
  form.username = ''
  form.password = ''
}

const showMessage = (msg, error) => {
  message.value = msg
  isError.value = error
  setTimeout(() => {
    message.value = ''
  }, 2000)
}
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: #f5f7fa;
}

.dashboard-header {
  background: white;
  padding: 20px 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dashboard-header h1 {
  color: #333;
  font-size: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info span {
  color: #666;
  font-size: 16px;
}

.logout-btn {
  padding: 8px 20px;
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: #ff3344;
}

.dashboard-main {
  padding: 30px;
}

.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 30px;
}

.card h2 {
  color: #333;
  font-size: 20px;
  margin-bottom: 20px;
}

.add-btn {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 20px;
  transition: transform 0.2s;
}

.add-btn:hover {
  transform: translateY(-2px);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  background: #f8f9fa;
  font-weight: 600;
  color: #555;
}

.edit-btn, .delete-btn {
  padding: 6px 14px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  margin-right: 8px;
  transition: opacity 0.3s;
}

.edit-btn {
  background: #667eea;
  color: white;
}

.delete-btn {
  background: #ff4757;
  color: white;
}

.edit-btn:hover, .delete-btn:hover {
  opacity: 0.8;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
}

.modal h3 {
  color: #333;
  font-size: 18px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.cancel-btn {
  padding: 8px 20px;
  background: #eee;
  color: #666;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.cancel-btn:hover {
  background: #ddd;
}

.modal-actions .submit-btn {
  padding: 8px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.message {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  z-index: 2000;
}

.message.success {
  background: #10b981;
}

.message.error {
  background: #ef4444;
}
</style>