import React from 'react'
import '../App.css' // Create this CSS file

const List = ({ items , fetchdata }) => {

   function deletefunction(id){
      console.log("deleteing product with id:", id);
           fetch(`http://localhost:3000/delete/${id}`, {
               method: "DELETE"
           })
           .then((response) => {
               if (response.ok) {
                   console.log("Product deleted successfully");
                      fetchdata(); // ⭐️⭐️⭐️ update list after delete
               } else {
                   console.error("Error deleting product");
               }
           })
           .catch((error) => {
               console.error("Error:", error);
           });
   }
  return (
    <div className="list-container">
      {items.map((item) => {
        return (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.name} className="card-image" />
            <div className="card-content">
              <h3>{item.name}</h3>
              <p className="description">{item.description}</p>
              <p className="price">₹{item.price}</p>
              <p className="category">{item.category}</p>
              <button onClick={() => deletefunction(item.id)}>Delete</button>
              <button> Edit</button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default List
