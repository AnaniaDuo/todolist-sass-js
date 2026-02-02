export default class ToDoList {
  constructor() {
    this._list = [];
  }
  getList() {
    return this._list;
  }
  clearList() {
    this._list = [];
  }
  addItemToList(itemObj) {
    this._list.push(itemObj);
  }
  removeItemFromList(id) {
    this._list.filter((i) => i.id != id);
  }
}
