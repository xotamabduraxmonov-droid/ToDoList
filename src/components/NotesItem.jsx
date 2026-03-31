import React, { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import editIcon from '/public/images/edit.svg'
import delIcon from '/public/images/del.svg'
import TodoContext from "../context"

const NotesItem = ({ note, toggle }) => {
  const { deleteNoteHandler, editNoteHandler } = useContext(TodoContext)
  const { t } = useTranslation()

  return (
    <div className="notes__item">
      <div className={`notes__item-info ${!toggle ? 'active' : ''}`}>
        <h2 className="notes__item-title">{note.title}</h2>
        <span className="notes__item-date">{note.date}</span>
      </div>

      <p className="notes__item-text">{note.text}</p>

      <div className="notes__item-buttons">
        <button
          className="notes__item-button color"
          onClick={() => editNoteHandler(note)}
        >
          <img src={editIcon} alt={t('editNote')} />
          <span>{t('editNote')}</span>
        </button>

        <button
          className="notes__item-button color2"
          onClick={() => deleteNoteHandler(note)}
        >
          <img src={delIcon} alt={t('deleteNote')} />
          <span>{t('deleteNote')}</span>
        </button>
      </div>
    </div>
  )
}

export default NotesItem











