import React, { useState } from "react";
import Leftbar from "../Leftbar";
import { createMaterial } from "../../api/material";
import toast from "react-hot-toast";

function CreateMaterial() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    classname: "",
    subjectname: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await createMaterial(formData);
    if (data.success) {
      toast.success("material added");
    }
  };

  return (
  
      <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
        <h2 className="text-3xl font-merri dark:text-dark-text">Create Material</h2>
        <form onSubmit={handleSubmit} className="base-container py-[5vh] w-3/4 font-comf ">
          <div className="mb-4">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 dark:text-dark-muted"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1 p-2 border dark:border-dark-border rounded-md w-full dark:bg-dark-card dark:text-dark-text"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-700 dark:text-dark-muted"
            >
              Content
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="4"
              className="mt-1 p-2 border dark:border-dark-border rounded-md w-full dark:bg-dark-card dark:text-dark-text"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="classname"
              className="block text-sm font-medium text-gray-700 dark:text-dark-muted"
            >
              Class Name
            </label>
            <input
              type="text"
              id="classname"
              name="classname"
              value={formData.classname}
              onChange={handleChange}
              className="mt-1 p-2 border dark:border-dark-border rounded-md w-full dark:bg-dark-card dark:text-dark-text"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="subjectname"
              className="block text-sm font-medium text-gray-700 dark:text-dark-muted"
            >
              Subject Name
            </label>
            <input
              type="text"
              id="subjectname"
              name="subjectname"
              value={formData.subjectname}
              onChange={handleChange}
              className="mt-1 p-2 border dark:border-dark-border rounded-md w-full dark:bg-dark-card dark:text-dark-text"
              required
            />
          </div>
          <div className="mt-4">
            <button
              type="submit"
              className="primary-btn text-sm"
            >
              Create Material
            </button>
          </div>
        </form>
      </div>
 
  );
}

export default CreateMaterial;
