// import { Close } from "@styled-icons/material";
import { useEffect } from "react";
import Modal from "react-modal";
import classes from "./modal.module.css";
// import { MdOutlineCancel } from "react-icons/md";

Modal.setAppElement("#__next");

const GlobalModal = (props) => {
  useEffect(() => {
    props.isOpen && (document.body.style.overflow = "hidden");
    !props.isOpen && (document.body.style.overflow = "");
  }, [props.isOpen]);

  return (
    <Modal
      isOpen={props.isOpen}
      onRequestClose={props.handleCloseModal}
      closeTimeoutMS={400}
      className={props.small ? classes.content_small : classes.content}
      overlayClassName={classes.overlay}
    >
      <div className='w-full overflow-x-hidden  overflow-y-auto px-5 pb-5 pt-10  relative bg-dark-blue no-scrollbar'>
        {/* <button
          className={classes.close_button}
          onClick={props.handleCloseModal}
        >
          <MdOutlineCancel width={25} height={25} />
        </button> */}
        {props.children}
      </div>
    </Modal>
  );
};

export default GlobalModal;
