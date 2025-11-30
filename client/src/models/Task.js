export default class Task {
  constructor({
    id = 0,
    title = '',
    description = '',
    status = '0',
    dueDate = null,
    createTime = new Date(),
    updateTime = null,
    deleteTime = null,
  } = {}) {
    this.id = id
    this.title = title
    this.description = description
    this.status = status
    this.dueDate = dueDate ? new Date(dueDate) : null
    this.createTime = createTime ? new Date(createTime) : new Date()
    this.updateTime = updateTime ? new Date(updateTime) : null
    this.deleteTime = deleteTime ? new Date(deleteTime) : null
  }
}
