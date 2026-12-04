$(function () {
  const $listContainer = $("#ft_list");
  const COOKIE_NAME = "ft_todo_list_jq";

  function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    const maxAgeSeconds = 60 * 60 * 24 * 30;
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
      return Array.isArray(parsed)
        ? parsed.filter((item) => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  }

  function syncCookieFromDom() {
    const todos = $listContainer
      .find(".todo-item")
      .map(function () {
        return $(this).text();
      })
      .get();
    saveTodosToCookie(todos);
  }

  function createTodoElement(text) {
    const $item = $("<div></div>").addClass("todo-item").text(text);

    $item.on("click", function () {
      const shouldRemove = confirm(`Do you want to remove "${text}"?`);
      if (shouldRemove) {
        $(this).remove();
        syncCookieFromDom();
      }
    });

    return $item;
  }

  $("#new-btn").on("click", function () {
    const input = prompt("Enter a new TO DO:");
    if (input === null) {
      return;
    }

    const trimmed = input.trim();
    if (trimmed === "") {
      return;
    }

    $listContainer.prepend(createTodoElement(trimmed));
    syncCookieFromDom();
  });

  function init() {
    const savedTodos = loadTodosFromCookie();
    savedTodos.forEach(function (todoText) {
      $listContainer.append(createTodoElement(todoText));
    });
  }

  init();
});
