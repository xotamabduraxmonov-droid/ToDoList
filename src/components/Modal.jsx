import React, { useState } from 'react'
import { toast } from "react-toastify"
import { v4 } from 'uuid'
import { useTranslation } from "react-i18next"

const Modal = ({
  closeModal,
  addOrChangeNoteHandler,
  isEdit,
  currentNote,
  isDelete,
  message,
  onConfirm,
  onCancel
}) => {
  const { t } = useTranslation()


  const [title, setTitle] = useState(currentNote?.title ?? '')
  const [text, setText] = useState(currentNote?.text ?? '')

  const addNoteOrChange = () => {
    const trimmedTitle = title.trim()
    const trimmedText = text.trim()

    if(trimmedTitle.length >= 2 && trimmedText.length >= 2) {
      const note = {
        id: currentNote?.id ?? v4(),
        title: trimmedTitle,
        text: trimmedText,
        date: currentNote?.date ?? new Date().toLocaleDateString()
      }

      addOrChangeNoteHandler(note)
      toast.success(`Заметка успешно ${currentNote ? 'изменена' : 'добавлена'}`, { autoClose: 2000 })
      closeModal()
    } else {
      toast.error('Нужно минимум вести 2 символа', { autoClose: 2000 })
    }
  }


  if (isDelete) {
  return (
    <div className="modal" onClick={onCancel}>
      <div className="modal__box" onClick={e => e.stopPropagation()}>
        <h2 className="modal__box-title">{message}</h2>

        <div className="modal__box-buttons">
          <button className="modal__box-button color2" onClick={onCancel}>
            {t('cancel')}
          </button>
          <button className="modal__box-button color" onClick={onConfirm}>
            {t('delete')}
          </button>
        </div>
      </div>
    </div>
  )
}


  return (
    <div className="modal" onClick={closeModal}>
      <div className="modal__box" onClick={e => e.stopPropagation()}>
        <h2 className="modal__box-title">
          {isEdit ? t('editNote') : t('add')} {t('orNote')}
        </h2>
        <div className="modal__box-fields">
          <div className="modal__box-field">
            <input
              placeholder="title"
              type="text"
              className="modal__box-field-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <span className="modal__box-field-span">Title</span>
          </div>
          <div className="modal__box-field">
            <input
              placeholder="text"
              type="text"
              className="modal__box-field-input"
              value={text}
              onChange={e => setText(e.target.value)}
            />
            <span className="modal__box-field-span">Text</span>
          </div>
        </div>
        <div className="modal__box-buttons">
          <button className="modal__box-button color2" onClick={closeModal}>{t('cancel')}</button>
          <button className="modal__box-button color" onClick={addNoteOrChange}>
            {isEdit ? t('editNote') : t('add')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal  