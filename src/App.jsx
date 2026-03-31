import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import editIcon from '/public/images/edit.svg'
import Modal from "./components/Modal"
import { ToastContainer } from "react-toastify"
import TodoContext from "./context"

function App() {

  const getLocalStorage = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const [notes, setNotes] = useState(getLocalStorage)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [currentNote, setCurrentNote] = useState(null)
  const [searchValue, setSearchValue] = useState('')


  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState(null)

  const notesBySearchValue = notes.filter(note =>
    note.title.toLowerCase().includes(searchValue.toLowerCase())
  )

  const setLocalStorage = () => localStorage.notes = JSON.stringify(notes)
  useEffect(() => { setLocalStorage() }, [notes])

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => {
    setIsModalOpen(false)
    setCurrentNote(null)
    setIsEdit(false)
  }

  const confirmDeleteHandler = (note) => {
    setNoteToDelete(note)
    setIsDeleteModalOpen(true)
  }

  const handleDelete = () => {
    setNotes(notes.filter(n => n.id !== noteToDelete.id))
    setIsDeleteModalOpen(false)
    setNoteToDelete(null)
  }

  const addOrChangeNoteHandler = (note) => {
    if(currentNote) {
      const updatedNotes = notes.map(item => item.id === note.id ? note : item)
      setNotes(updatedNotes)
    } else {
      setNotes([...notes, note])
    }
  }

  const editNoteHandler = (note) => {
    setCurrentNote(note)
    setIsEdit(true)
    openModal()
  }


  return (
    <TodoContext.Provider value={{
      deleteNoteHandler: confirmDeleteHandler,
      editNoteHandler
    }}>
      <ToastContainer />
      <Navbar searchValue={searchValue} setSearchValue={setSearchValue} />
      <Notes notes={notesBySearchValue} />

      {isModalOpen && (
        <Modal
          currentNote={currentNote}
          isEdit={isEdit}
          addOrChangeNoteHandler={addOrChangeNoteHandler}
          closeModal={closeModal}
        />
      )}

      {isDeleteModalOpen && (
        <Modal
          isDelete={true}
          message={`Вы хотите удалить заметку "${noteToDelete.title}"?`}
          onConfirm={handleDelete}
          onCancel={() => setIsDeleteModalOpen(false)}
        />
      )}

      <button className="add" onClick={openModal}>
        <img src={editIcon} alt="Add note" />
      </button>
    </TodoContext.Provider>
  )
}

export default App
