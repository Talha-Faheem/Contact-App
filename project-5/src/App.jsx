import "./App.css";
import React from "react";
import Nav from "./nav.jsx";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { GrAdd } from "react-icons/gr";
import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./config/firebase";
import { getDocs } from "firebase/firestore";
import Contact from "./card.jsx";
import AddAndUpdate from "./AddAndupdate.jsx";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [contacts, setcontact] = useState([]);

  useEffect(() => {
    const getdata = async () => {
      try {
        const contactdata = collection(db, "contact");

        onSnapshot(contactdata, (snapshot) => {
          const contactList = snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
          });

          setcontact(contactList);
          console.log(contacts);
        });
      } catch (error) {
        console.log(error);
      }
    };

    getdata();
  }, []);

  const search = (e) => {
    const value = e.target.value.toLowerCase();
    if (value === "") {
      setcontact(contacts);
    }
    const contactdata = collection(db, "contact");

        onSnapshot(contactdata, (snapshot) => {
          const contactList = snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
          });
          
          const filteredContacts = contactList.filter((contact) => {
            return contact.Name.toLowerCase().includes(value);
          });
          setcontact(filteredContacts);
          
          return filteredContacts;
        })
  };

  const [isOpen, setOpen] = useState(false);

  const onOpen = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <div className=" max-w-[370px] m-auto w-[95%]  ">
        <Nav></Nav>
        <div className="flex items-center justify-center h-[60px] ">
          <div className="bg-transparent m-4 h-[40px] rounded-lg flex items-center justify-center gap-4 border-2 border-white  w-[90%] px-2">
            <HiMagnifyingGlass className="invert-[1]" />
            <input
              onChange={search}
              className="transparent outline-0 w-[80%] text-white"
              type="text"
            />
          </div>

          <div
            onClick={onOpen}
            className="bg-white m-4 h-[40px] rounded-[50%] flex items-center justify-center gap-4 w-[17%] border-0 text-xl"
          >
            <GrAdd className="w-8" />
          </div>
        </div>

        <div className="m-auto">
          {contacts.map((contact) => (
            <Contact key={contact.id} contact={contact}></Contact>
          ))}
        </div>
      </div>
      <AddAndUpdate isOpen={isOpen} onClose={onClose}></AddAndUpdate>
      <ToastContainer position="bottom-right" />
    </>
  );
}

export default App;
