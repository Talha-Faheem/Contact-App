import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Model from "./model";
import { db } from "./config/firebase";
import { addDoc, doc, collection, updateDoc } from "firebase/firestore";
import { ToastContainer, toast } from "react-toastify";
import * as Yup from "yup";

function AddAndUpdateContact({ isOpen, onClose, Update, contact }) {
  const contactSchema = Yup.object().shape({
    Name: Yup.string().required("Name is required"),
    Email: Yup.string().email("Invalid email").required("Email is required"),
  });

  const addContact = async (contact) => {
    try {
      const contactdata = collection(db, "contact");
      await addDoc(contactdata, contact);
      console.log("Contact added successfully");
      toast.success("Contact added successfully");
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  const UpdateContact = async (id, updatedData) => {
    try {
      const contactRef = doc(db, "contact", id);
      await updateDoc(contactRef, updatedData);
      console.log("Contact updated successfully");
      toast.success("Contact Updated successfully");
      onClose();
    } catch (error) {
      console.log(error);
    }
  };
  return (
  

    <div >
      <Model isOpen={isOpen} onClose={onClose} >
        <Formik 
          validationSchema={contactSchema}
          initialValues={
            Update
            ? {
              Name: contact.Name,
              Email: contact.Email,
            }
            : {
              Name: "",
              Email: "",
            }
          }
          onSubmit={(values) => {
            Update ? UpdateContact(contact.id, values) : addContact(values);
            
            console.log(values);
          }}
          >
          <Form className="flex flex-col gap-2 justify-center  w-[100%]">
            <div className="flex flex-col gap-2">
              <label htmlFor="Name">Name</label>
              <Field name="Name" className="h-8 border pl-3 pr-3" />
              <div className="text-red-600 text-[10px]">
                <ErrorMessage name="Name" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="Email">Email</label>
              <Field name="Email" className="h-8 border pl-3 pr-3" />
              <div className="text-red-600 text-[10px]">
                <ErrorMessage name="Email" />
              </div>
            </div>

            <button className="bg-orange-400 px-3 py-3 rounded-2xl self-end">
              {Update ? "Update" : "Add"} Contact
            </button>
          </Form>
        </Formik>
      </Model>
    </div>

  );
}
export default AddAndUpdateContact;
