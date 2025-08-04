import { useState } from "react";

const Form = ({ fetchdata }) => {
    const [data,setdata] = useState({name:"",description:"",price:"",category:"",image:"",stock:"",rating:""});
    function handlechange(e){
        const { name, value } = e.target;
           setdata((prevdata)=>{
             return {...prevdata,[name]: value}
           })
           fetchdata();
    }
     function submit(e){
              e.preventDefault();
              console.log("form submitted");
               fetch("http://localhost:3000/addproducts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
               })
               .then((response) => response.json())
               .then((data) => {
                   console.log("Success:", data);
                   setdata({title:"",description:"",price:"",category:"",image:"",stock:"",rating:""});
               })
               .catch((error) => {
                   console.error("Error:", error);
               });
     }
    return (
        <form action="" onSubmit={(e)=>submit(e)}>
            <input type="text" placeholder="Enter your name"  name="name" value={data.name}  onChange={handlechange}/>
            <input type="text" placeholder="Enter your email" name="description" value={data.description} onChange={handlechange} />
            <input type="text" placeholder="Enter your password" name="price" value={data.price} onChange={handlechange} />
            <input type="text" placeholder="Enter your password" name="category" value={data.category} onChange={handlechange} />
            <input type="text" placeholder="Enter your age" name="image" value={data.image} onChange={handlechange}/>
            <input type="text" placeholder="Enter your age" name="stock" value={data.stock} onChange={handlechange} />
            <input type="text" placeholder="Enter your age" name="rating" value={data.rating} onChange={handlechange} />
            <button type="submit">Submit</button>

        </form>
    )
}
export default Form;