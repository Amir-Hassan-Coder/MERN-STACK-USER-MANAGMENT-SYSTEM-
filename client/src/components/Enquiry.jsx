import React, { useState, useEffect } from "react";
import EnquiryList from "./EnquiryList";
import axios from "axios";

const Enquiry = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [enquiry, setEnquiryList] = useState([]);
  const [updateId, setUpdateId] = useState(null);

  // 🔹 GET DATA WHEN PAGE LOAD
  useEffect(() => {
    allUsersData();
  }, []);

  const submitData = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:9119/api/website/enquiry/insert", formData)
      .then((res) => {
        console.log("Inserted:", res.data);
        setFormData({ name: "", email: "", phone: "", message: "" });

        // 🔹 Insert ke baad data reload
        allUsersData();
      })
      .catch((error) => {
        console.log("ERROR:", error);
      });
  };

  // update logic 
  const editUser = (item) => {
    setFormData({
      name: item.name,
      email: item.email,
      phone: item.phone,
      message: item.message,
    });
    setUpdateId(item._id);
  };

   // 🔄 UPDATE — status check
  const updateUser = () => {
    axios
      .put(
        `http://localhost:9119/api/website/enquiry/update/${updateId}`,
        formData
      )
      .then((res) => res.data)
      .then((result) => {
        if (result.status === 1) {
          alert("✔️ Data Updated Successfully");
          setFormData({ name: "", email: "", phone: "", message: "" });
          setUpdateId(null);
          allUsersData();
        } else {
          alert("❌ Update Failed");
        }
      })
      .catch((err) => console.log("Update error:", err));
  };

  // update end 
//  delele users 
const deleteUser = (id) => {
    if (!window.confirm("Are you sure? Delete this record?")) return;

    axios
      .delete(`http://localhost:9119/api/website/enquiry/delete/${id}`)
      .then((res) => res.data)
      .then((result) => {
        if (result.status === 1) {
          alert("🗑 Record Deleted");
          allUsersData();
        } else {
          alert("❌ Delete Failed");
        }
      })
      .catch((err) => console.log("Delete error:", err));
  };
// delete end 
  const getValue = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const allUsersData = () => {
    axios
      .get("http://localhost:9119/api/website/enquiry/get")
      .then((res) => res.data)
      .then((finalData) => {
        if (finalData.status === 1) {
          setEnquiryList(finalData.enquiry);
        }
      })
      .catch((error) => {
        console.log("Fetch Error:", error);
      });
  };


  return (
    <div className="container">

      {/* LEFT FORM */}
      <div className="formBox">
        <h2 className="heading">Enquiry Form</h2>
        <form onSubmit={submitData}>
          <input type="text" value={formData.name} onChange={getValue} name="name" placeholder="Name" className="input" />
          <input type="email" value={formData.email} onChange={getValue} name="email" placeholder="Email" className="input" />
          <input type="text" value={formData.phone} onChange={getValue} name="phone" placeholder="Phone" className="input" />
          <textarea placeholder="Message" value={formData.message} onChange={getValue} name="message" className="textarea"></textarea>
          <button type="submit" className="button">Save</button>
        </form>
      </div>

      {/* RIGHT TABLE */}
      <EnquiryList data={enquiry}  editUser={editUser}  deleteUser={deleteUser}/>
     
    </div>
  );
};

export default Enquiry;
