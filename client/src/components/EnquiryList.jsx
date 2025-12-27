import React from 'react'

const EnquiryList = ({ data , editUser, deleteUser }) => {
  return (
    <div className="tableBox">
      <h2 className="heading">Enquiry List</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((item, i) => (
              <tr key={item._id}>
                <td>{i + 1}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.message}</td>
                {/* <td><a href="#" className="link">Edit</a></td> */}
                {/* <td><a href="#" className="link">Delete</a></td> */}

                  <td>
                <button onClick={() => editUser(item)} className="link">
                  Edit
                </button>
              </td>

              <td>
                <button onClick={() => deleteUser(item._id)} className="link">
                  Delete
                </button>
              </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="7">No Data Found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default EnquiryList
