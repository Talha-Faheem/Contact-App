import React from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "./config/firebase";
import AddAndUpdate from "./AddAndupdate.jsx";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';


function Card({ contact }) {
  const [isOpen, setOpen] = useState(false);
  
  const onOpen = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const deleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "contact", id));
      console.log("Contact deleted successfully");
      toast.success("Contact deleted successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const Update = () => {
    onOpen();
  };

  return (
    <>
      <div
        key={contact.id}
        className="bg-amber-100 flex gap-2 w-[92%] h-16 rounded-lg items-center justify-between m-4 p-3 "
      >
        <div className="flex gap-3 items-center ">
          <img
            className="h-12 w-12"
            src="/images/ph_user-circle-thin.png"
            alt=""
          />
          <div className="flex flex-col gap-1 w-[72%]">
            <h2>{contact.Name}</h2>
            <p  className="truncate text-[11px]">{contact.Email}</p>
          </div>
        </div>
        <div className="flex justify-center h-8 gap-2 w-14">
          <img onClick={Update} src="/images/Vector.png" alt="" />
          <img
            onClick={() => deleteContact(contact.id)}
            src="/images/mdi_trash-can-empty.png"
            alt=""
          />
        </div>
      </div>

      <AddAndUpdate contact={contact} Update isOpen={isOpen} onClose={onClose}></AddAndUpdate>
      
    </>
  );
}
export default Card;
