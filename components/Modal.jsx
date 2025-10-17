import React from 'react'
import PasswordForm from './PasswordForm';
import './Modal.css';

const Modal = () => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <PasswordForm />
      </div>
    </div>
  );
}

export default Modal
