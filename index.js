// this is for express------
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const port = 3000


const app = express();
app.use(cors());
app.use(express.json())

// from mongoDB------






const uri = "mongodb+srv://pat-mongo:OvbbBBDNmYvKaZgG@cluster0.be4pazl.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();


        // make a databsae
        const database = client.db('pstService')
        const patServices = database.collection('services');
        const orderCollections = database.collection('orders');



        // for reciving data  creat user ...
        app.post('/services', async (req, res) => {

            const data = req.body;
            console.log(data);
            const result = await patServices.insertOne(data);
            res.send(result)
        })

        // particular data for details page

        app.get('/services/:id', async (req, res) => {
            const id = req.params
            console.log(id)

            const query = { _id: new ObjectId(id) }

            const result = await patServices.findOne(query)
            console.log(result)
            res.send(result)


        })


        // get data from mongo

        app.get('/services', async (req, res) => {
            const { category } = req.query
            console.log(category);
            const query = {}
            if (category) {
                query.category = category
            }
            const result = await patServices.find(query).toArray();
            res.send(result)
        })


        app.get('/MyListing', async (req, res) => {

            const { email } = req.query
            const query = { email }
            const result = await patServices.find(query).toArray()
            res.send(result)

        })



        // for orders  


        app.post('/orders', async (req, res) => {
            const data = req.body
            console.log(data)
            const result = await orderCollections.insertOne(data)
            res.status(201).send(result)
        })



        // send data in front-end
        app.get('/orders', async (req, res) => {
            const result = await orderCollections.find().toArray();
            res.status(200).send(result);
        });





        // to update the value

        app.put('/update/:id', async (req, res) => {
            const data = req.body;
            const id = req.params
            const query = { _id: new ObjectId(id) }
            const updateServices = {
                $set: data
            }

            const result = await patServices.updateOne(query, updateServices)
            res.send(result)

        })

        // for delete

        app.delete('/delete/:id', async (req, res) => {
            const id = req.params
            const query = { _id: new ObjectId(id) }
            const result = await patServices.deleteOne(query)
            res.send(result)

        }









        )
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('hello i am tahsin mong')


})

app.listen(port, () => {
    console.log(`server is running on ${port}`);
})



