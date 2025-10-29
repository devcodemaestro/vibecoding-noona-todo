// Firebase SDK import
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  set,
  update,
  remove,
  onValue,
  off,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

// Firebase 설정 파일 import
import { firebaseConfig } from "./config.js";

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const todosRef = ref(database, "todos");

// 할일 데이터 저장소
let todos = [];
let currentFilter = "all";
let todosListener = null;

// DOM 요소 가져오기
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const statsText = document.getElementById("statsText");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filterBtns = document.querySelectorAll(".filter-btn");

// Realtime Database에서 할일 불러오기 (실시간 구독)
function subscribeTodos() {
  // 기존 리스너가 있으면 제거
  if (todosListener) {
    off(todosRef, "value", todosListener);
  }

  todosListener = onValue(
    todosRef,
    (snapshot) => {
      todos = [];
      const data = snapshot.val();

      if (data) {
        // Realtime Database는 객체 형태로 반환되므로 변환 필요
        Object.keys(data).forEach((key) => {
          todos.push({
            id: key,
            text: data[key].text || "",
            completed: data[key].completed || false,
            createdAt: data[key].createdAt || 0,
          });
        });

        // 생성 시간 기준 최신순 정렬
        todos.sort((a, b) => {
          const aTime = a.createdAt || 0;
          const bTime = b.createdAt || 0;
          return bTime - aTime;
        });
      }

      renderTodos();
    },
    (error) => {
      console.error("할일 불러오기 실패:", error);
      console.error("에러 상세:", error.code, error.message);
      alert(`할일을 불러오는데 실패했습니다.\n에러: ${error.message}`);
    }
  );
}

// 할일 추가 (Realtime Database)
async function addTodo() {
  const text = todoInput.value.trim();

  if (text === "") {
    alert("할 일을 입력해주세요!");
    return;
  }

  try {
    // push()를 사용하여 자동 ID 생성
    const newTodoRef = push(todosRef);
    await set(newTodoRef, {
      text: text,
      completed: false,
      createdAt: serverTimestamp(),
    });

    todoInput.value = "";
    console.log("할일이 성공적으로 추가되었습니다.");
    // onValue가 자동으로 업데이트하므로 renderTodos() 호출 불필요
  } catch (error) {
    console.error("할일 추가 실패:", error);
    console.error("에러 상세:", error.code, error.message);
    alert(`할일을 추가하는데 실패했습니다.\n에러: ${error.message}`);
  }
}

// 할일 삭제 (Realtime Database)
async function deleteTodo(id) {
  try {
    const todoRef = ref(database, `todos/${id}`);
    await remove(todoRef);
    console.log("할일이 성공적으로 삭제되었습니다.");
    // onValue가 자동으로 업데이트하므로 renderTodos() 호출 불필요
  } catch (error) {
    console.error("할일 삭제 실패:", error);
    console.error("에러 상세:", error.code, error.message);
    alert(`할일을 삭제하는데 실패했습니다.\n에러: ${error.message}`);
  }
}

// 할일 완료 토글 (Realtime Database)
async function toggleTodo(id) {
  try {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    const todoRef = ref(database, `todos/${id}`);
    await update(todoRef, {
      completed: !todo.completed,
    });
    console.log("할일 상태가 성공적으로 변경되었습니다.");
    // onValue가 자동으로 업데이트하므로 renderTodos() 호출 불필요
  } catch (error) {
    console.error("할일 완료 상태 변경 실패:", error);
    console.error("에러 상세:", error.code, error.message);
    alert(`할일 상태를 변경하는데 실패했습니다.\n에러: ${error.message}`);
  }
}

// 할일 수정 (Realtime Database)
async function editTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  const newText = prompt("할 일을 수정하세요:", todo.text);

  if (newText === null || newText.trim() === "") {
    return;
  }

  try {
    const todoRef = ref(database, `todos/${id}`);
    await update(todoRef, {
      text: newText.trim(),
    });
    console.log("할일이 성공적으로 수정되었습니다.");
    // onValue가 자동으로 업데이트하므로 renderTodos() 호출 불필요
  } catch (error) {
    console.error("할일 수정 실패:", error);
    console.error("에러 상세:", error.code, error.message);
    alert(`할일을 수정하는데 실패했습니다.\n에러: ${error.message}`);
  }
}

// 필터 변경
function setFilter(filter) {
  currentFilter = filter;
  filterBtns.forEach((btn) => {
    if (btn.dataset.filter === filter) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  renderTodos();
}

// 완료된 할일 모두 삭제 (Realtime Database)
async function clearCompleted() {
  const completedTodos = todos.filter((t) => t.completed);
  const count = completedTodos.length;

  if (count === 0) {
    alert("완료된 할 일이 없습니다.");
    return;
  }

  if (confirm(`완료된 할 일 ${count}개를 삭제하시겠습니까?`)) {
    try {
      const deletePromises = completedTodos.map((todo) => {
        const todoRef = ref(database, `todos/${todo.id}`);
        return remove(todoRef);
      });
      await Promise.all(deletePromises);
      console.log(`${count}개의 완료된 할일이 성공적으로 삭제되었습니다.`);
      // onValue가 자동으로 업데이트하므로 renderTodos() 호출 불필요
    } catch (error) {
      console.error("완료된 할일 삭제 실패:", error);
      console.error("에러 상세:", error.code, error.message);
      alert(`완료된 할일을 삭제하는데 실패했습니다.\n에러: ${error.message}`);
    }
  }
}

// 통계 업데이트
function updateStats() {
  const total = todos.length;
  const active = todos.filter((t) => !t.completed).length;
  const completed = todos.filter((t) => t.completed).length;

  if (total === 0) {
    statsText.textContent = "할 일이 없습니다";
  } else {
    statsText.textContent = `전체 ${total}개 (진행 ${active}개 / 완료 ${completed}개)`;
  }
}

// 할일 목록 렌더링
function renderTodos() {
  // 필터링
  let filteredTodos = todos;
  if (currentFilter === "active") {
    filteredTodos = todos.filter((todo) => !todo.completed);
  } else if (currentFilter === "completed") {
    filteredTodos = todos.filter((todo) => todo.completed);
  }

  // 목록 렌더링
  if (filteredTodos.length === 0) {
    todoList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <p>등록된 할 일이 없습니다.</p>
      </div>
    `;
  } else {
    todoList.innerHTML = filteredTodos
      .map(
        (todo) => `
        <li class="todo-item">
          <input 
            type="checkbox" 
            class="todo-checkbox" 
            ${todo.completed ? "checked" : ""}
            onchange="toggleTodo('${todo.id}')"
          >
          <span class="todo-text ${todo.completed ? "completed" : ""}">
            ${todo.text}
          </span>
          <div class="todo-actions">
            <button class="edit-btn" onclick="editTodo('${todo.id}')">
              수정
            </button>
            <button class="delete-btn" onclick="deleteTodo('${todo.id}')">
              삭제
            </button>
          </div>
        </li>
      `
      )
      .join("");
  }

  updateStats();
}

// 이벤트 리스너
addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
  });
});

// 전역 함수 (onclick 이벤트를 위해)
window.toggleTodo = toggleTodo;
window.editTodo = editTodo;
window.deleteTodo = deleteTodo;

// 초기화 - Realtime Database 실시간 구독 시작
subscribeTodos();
