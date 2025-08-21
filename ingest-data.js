import 'dotenv/config';
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { MongoClient } from 'mongodb';
import { getEmbedding } from './get-embeddings.js';
import * as fs from 'fs';


async function run() {
    // console.log(process.env.ATLAS_CONNECTION_STRING);
    
    const client = new MongoClient(process.env.ATLAS_CONNECTION_STRING);
    let data;
    try {
        // Save online PDF as a file
        // const rawData = await fetch("./mongodb.pdf");
        // const pdfBuffer = await rawData.arrayBuffer();
        // const pdfData = Buffer.from(pdfBuffer);
        // fs.writeFileSync("investor-report.pdf", pdfData);
        try{
            const loader = new PDFLoader(`investor-report.pdf`);
            data = await loader.load();    
        } catch (e) {
            console.error("PDFLoader Error:", e.message)
            throw new Error(e.stack)
        }
        
        // Chunk the text from the PDF
        const textSplitter = new RecursiveCharacterTextSplitter({
            chunkSize: 400,
            chunkOverlap: 20,
        });
        const docs = await textSplitter.splitDocuments(data);
        // docs.length -= 76;
        console.log(`Successfully chunked the PDF into ${docs.length} documents.`);
        
        // console.log(docs);
        // exit;

        // Connect to your Atlas cluster
        await client.connect();
        const db = client.db("rag_db");
        const collection = db.collection("test");

        console.log("Generating embeddings and inserting documents...");
        const insertDocuments = [];

        const batchSize =5;
        for(let i=0; i < docs.length; i += batchSize) {
            const batch = docs.slice(i, i + batchSize);
        

        await Promise.all(batch.map(async (doc, key) => {

            // Generate embeddings using the function that you defined
            const embedding = await getEmbedding(doc.pageContent);
           
            // Add the document with the embedding to array of documents for bulk insert
            insertDocuments.push({
                document: doc,
                embedding: embedding
            });

            // console.log(`Chunk=${key+1} done.`)
        }));
        console.log(`batch start from ${i} to ${i + batchSize} are done.`);
    }

        // Continue processing documents if an error occurs during an operation
        const options = { ordered: false };

        // Insert documents with embeddings into Atlas
        try {
            const result = await collection.insertMany(insertDocuments, options);  
            console.log("Count of documents inserted: " + result.insertedCount);     
        } catch (e) {
            console.error("insertMany Error:", e.message)
            throw new Error(e.stack)
        }
    } catch (err) {
        console.log(err.stack);
    }
    finally {
        await client.close();
    }
}
run().catch(console.dir);