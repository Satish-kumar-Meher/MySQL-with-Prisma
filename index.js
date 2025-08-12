// const express = require('express')
import express from "express"


import prisma from "./DB/db.config.js";

const app = express()
const port = 3000

app.use(express.json())
app.use(express.urlencoded({extended:false}))


app.get('/user', async(req, res) => {

  
    const users = await prisma.user.findMany();

  res.send({users,total:users.length})
})

app.post('/signup', async(req, res) => {

const {name,email,password} = req.body

const existUser = await prisma.user.findFirst({
    where : {
      email:email
    }
  })

  if(existUser){
    res.status(401).send({message:"user already exist"})
    return
  }

const data = await prisma.user.create({
  data: {name,email,password}
})

  res.send({success:true,message:"user created successfully",user:data})
})


app.put('/update/:id',async (req,res) => {
      const {params,body} = req
      const obj = {}
      if(body.name){
        obj['name'] = body.name
      }
       if(body.email){
        obj['email'] = body.email
      }
      const existUser = await prisma.user.findFirst({
        where:{
          id:parseInt(params.id)
        }
      })
      if(!existUser){
        res.status(401).send({message:"user not exist"})
      return
      }

      const updatedData = await prisma.user.update({
        where : {
           id:parseInt(params.id)
        },
        data:obj
      })
      res.status(200).send({message:"user updated successfully",updatedUser:updatedData})
})


app.delete('/delete/:id',async (req,res) => {
      const {params} = req
  

      const existUser = await prisma.user.findFirst({
        where:{
          id:parseInt(params.id)
        }
      })
      if(!existUser){
        res.status(401).send({message:"user not exist"})
      return
      }

      const deletedData = await prisma.user.delete({
        where : {
           id:parseInt(params.id)
        }
      })
      res.status(200).send({message:"user deleted successfully",deletedUser:deletedData})
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
