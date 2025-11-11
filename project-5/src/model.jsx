import React from "react";
import { createPortal } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";
function Model({ isOpen, onClose,children }) {
  return createPortal(
    <>
      {isOpen && (
        <>
        
          <div className="fixed inset-0 flex justify-center items-center z-50">
        <div className="bg-white text-black p-6 rounded-2xl w-[95%] max-w-[370px] relative">
            <div>
                <AiOutlineClose onClick={onClose} className="text-2xl float-right  cursor-pointer"/>
            </div>
            {children}
          </div>
          </div>
          <div onClick={onClose} className="absolute top-0 backdrop-blur-sm h-screen w-screen "/>
        </>
      )}
    </>,
    document.getElementById("root-modal")
  );
}
export default Model; 