import ToDoList from "./todolist.js";
import ToDoItem from "./todoitem.js";

const todoList = new ToDoList();

// Launch app

document.addEventListener("readystatechange", (event) => {
  if (event.target.readyState === "complete") {
    console.log("loading complete");
    initApp();
  }
});

const initApp = () => {
  // Add event listeners for form submission when adding item
  const addItemForm = document.getElementById("itemEntryForm");
  addItemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    processSubmission();
  });

  // Add event listeners for clear button to clear list
  const clearList = document.getElementById("clearItems");
  clearList.addEventListener("click", (event) => {
    const list = todoList.getList();
    if (list.length) {
      const confirmed = confirm(
        "Are you sure you want to clear the entire list?",
      );
      if (confirmed) {
        todoList.clearList();
        updatePersistentData(todoList.getList());
        refreshPage();
      }
    }
  });

  // Procedural
  // Load list object from localStorage

  loadListFromLocalStorage();

  refreshPage();
};

const processSubmission = () => {
  const newEntryText = getNewEntry();
  if (!newEntryText) return;
  const nextItemId = calcNextItemId();
  const todoItem = createNewItem(nextItemId, newEntryText);
  console.log("what is todoItem", todoItem);
  todoList.addItemToList(todoItem);

  // TODO: Update persistent data
  updatePersistentData(todoList.getList());

  refreshPage();
};

const createNewItem = (itemId, itemText) => {
  const newItem = new ToDoItem();
  newItem.setId(itemId);
  newItem.setItem(itemText);
  return newItem;
};

const getNewEntry = () => {
  return document.getElementById("newItem").value.trim();
};
const calcNextItemId = () => {
  const list = todoList.getList();
  if (list.length === 0) return 1;
  else return list[list.length - 1].getId() + 1;
};

const loadListFromLocalStorage = () => {
  const storageList = localStorage.getItem("myToDoList");
  if (typeof storageList !== "string") return;
  const parsedList = JSON.parse(storageList);
  parsedList.forEach((itemObj) => {
    const newTodoItem = createNewItem(itemObj._id, itemObj._item);
    todoList.addItemToList(newTodoItem);
  });
};

const refreshPage = () => {
  // clear list display (not from actual data)
  clearListDisplay();
  // render list
  renderList();
  // clear item entry field
  clearItemEntryField();
  //set focus on item entry field
  setFocusOnItemEntryField();
};

const clearListDisplay = () => {
  const parentElement = document.getElementById("listItems");
  deleteContents(parentElement);
};

const deleteContents = (parentElement) => {
  const lastChild = parentElement?.lastElementChild;

  while (lastChild) {
    parentElement.removeChild(lastChild);
    lastChild = parentElement.lastElementChild;
  }
};

const renderList = () => {
  const dataList = todoList.getList();
  dataList.forEach((item) => buildListItem(item));
};

const buildListItem = (item) => {
  const div = document.createElement("div");
  div.className = "item";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = item.getId();
  checkbox.tabIndex = 0;
  addClickListenerToCheckBox(checkbox);

  const label = document.createElement("label");
  label.htmlFor = item.getId();
  label.textContent = item.getItem();
  div.appendChild(checkbox);
  div.appendChild(label);
  const listItemsContainer = document.getElementById("listItem");
  listItemsContainer.appendChild(div);
};

const addClickListenerToCheckBox = (checkbox) =>
  // when clicking checkbox, remove item from list data and remove item from displayed list

  checkbox.addEventListener("click", (event) => {
    todoList.removeItemFromList(checkbox.id);
    // TODO: remove from persistent data
    updatePersistentData(todoList.getList());
    setTimeout(() => {
      refreshPage();
    }, 1000);
  });

{
}

const clearItemEntryField = () => {
  document.getElementById("newItem").value = "";
};

const setFocusOnItemEntryField = () => {
  document.getElementById("newItem").focus();
};

const updatePersistentData = (listItems) => {
  localStorage.setItem("myToDoList", JSON.stringify(listItems));
};
