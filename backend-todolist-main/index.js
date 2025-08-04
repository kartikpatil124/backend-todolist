const express = require("express");
const fs = require("fs");
const cors = require("cors");
const { error } = require("console");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    fs.readFile("db.json", "utf8", (err, data) => {
        if (err) {
            res.status(500).send("Error reading file");
            return;
        }
       else{
         res.send(data);
         console.log(data);
       }
    });
})


app.post("/addproducts",(req,res)=>{
    const products= req.body;
      fs.readFile("db.json","utf-8",(error,data)=>{
           if (error) {
            res.status(500).send("Error reading file");
            return;
        }
       else{
        
            const existingData = JSON.parse(data);
            const idss = existingData.products[existingData.products.length - 1].id + 1;
              const newdata = {
            ...products,
            id: idss
            };

         existingData.products.push(newdata);
         console.log(existingData);
         fs.writeFile("db.json",JSON.stringify(existingData, null, 2), (err) => {
            if (err) {
                res.status(500).send("Error writing file");
                return;
            }
            res.status(201).send("Product added successfully");
         });



       }
             
      })
        
})



app.delete("/delete/:id",(req,res)=>{
     const id = parseInt(req.params.id);

        fs.readFile("db.json","utf-8",(error,data)=>{
                if(error){
                     console.log("error running file");
                }
                 else{
                     const existingData = JSON.parse(data);
                     const updateddata = existingData.products.filter((item)=>item.id!==id);
                     fs.writeFile("db.json",JSON.stringify({products: updateddata}), (err) => {
                        if (err) {
                            res.status(500).send("Error writing file");
                            return;
                        }
                        res.send(id);
                    });
                }
        });
})
 
 app.listen(3000,()=>{
    console.log("Server is running on port 3000");
 })