const listContainer = document.getElementById("ft_list");
const newButton = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function saveTodosToCookie(todos) {
  const encoded = encodeURIComponent(JSON.stringify(todos));
  const maxAgeSeconds = 60 * 60 * 24 * 30; // 30 days
  document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax`;
}

function loadTodosFromCookie() {
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (!target) {
    return [];
  }

  const rawValue = target.substring(COOKIE_NAME.length + 1);
  try {
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function getCurrentTodosTopToBottom() {
  return Array.from(listContainer.querySelectorAll(".todo-item")).map(
    (el) => el.textContent
  );
}

function syncCookieFromDom() {
  saveTodosToCookie(getCurrentTodosTopToBottom());
}

function createTodoElement(text) {
  const item = document.createElement("div");
  item.className = "todo-item";
  item.textContent = text;

  item.addEventListener("click", () => {
    const shouldRemove = confirm(`Do you want to remove "${text}"?`);
    if (shouldRemove) {
      item.remove();
      syncCookieFromDom();
    }
  });

  return item;
}

function addTodoToTop(text, shouldSave = true) {
  const item = createTodoElement(text);
  listContainer.prepend(item);
  if (shouldSave) {
    syncCookieFromDom();
  }
}

newButton.addEventListener("click", () => {
  const input = prompt("Enter a new TO DO:");
  if (input === null) {
    return;
  }

  const trimmed = input.trim();
  if (trimmed === "") {
    return;
  }

  addTodoToTop(trimmed, true);
});

function init() {
  const savedTodos = loadTodosFromCookie();
  // savedTodos is ordered top-to-bottom; append in order so first stays at top
  savedTodos.forEach((todoText) => {
    const item = createTodoElement(todoText);
    listContainer.append(item);
  });
}

init();
