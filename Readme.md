# Retrieval-Augmented Generation(RAG) Example
# Hugging Face With Mongodb Atlas Vector Search Example
This example demonstrates how to use Hugging Face with MongoDB Atlas for vector search capabilities.
## Prerequisites
- Node.js installed
- MongoDB Atlas account
- Hugging Face API key
- MongoDB Atlas CLI installed
## Setup
1. **Clone the repository**:
   ```bash
   git clone
    ```
2. **Set up your MongoDB Atlas cluster**:
   - Create a new cluster or use an existing one.
   - Ensure you have the necessary permissions to create collections and indexes.
3. **Configure your environment variables**:
    - Create a `.env` file in the root directory of your project.
    - Add your MongoDB connection string and Hugging Face API key:
      ```plaintext
      ATLAS_CONNECTION_STRING=your_mongodb_connection_string
      HUGGING_FACE_ACCESS_TOKEN=your_hugging_face_api_key
      ```
4. **Install dependencies**:
    ```bash
    npm install
    ```
5. **Run the data ingestion script**:

    1. Add your pdf file on root of this application and give the path inside this file.
    2. run below file
    ```bash
    node ingest-data.js
    ```
6. **Run the vector indexing script**:
    ```bash
    node rag-vector-index.js
    ```
7. **Generate responses using the indexed data**:

    1. Add your prompt and query in this file 
    e.g 
    ```javascript
    const prompt = "What is the capital of France?";
    const query = "capital of France";
    ```
    2. run below file
    ```bash
    node generate-responses.js
    ```
## Overview
This example showcases how to integrate Hugging Face with MongoDB Atlas to perform vector search operations. It includes scripts for data ingestion, vector indexing, and response generation.
## Ingestion Script
- The `ingest-data.js` script fetches data from the Hugging Face API and ingests it into your MongoDB Atlas cluster.
- It uses the Hugging Face models to generate embeddings for the data.
## Vector Indexing Script
- The `rag-vector-index.js` script creates a vector index in MongoDB Atlas using the embeddings generated from the ingestion script.
## Response Generation Script
- The `generate-responses.js` script queries the vector index to generate responses based on the indexed data.
## Requirements
- Node.js
- MongoDB Atlas account
- Hugging Face API key
## Features
- Data ingestion from Hugging Face API
- Vector indexing in MongoDB Atlas
- Response generation using indexed data
## Example Data
- You can modify the ingestion script to use your own dataset or other Hugging Face datasets.
## Running the Example
- Ensure you have completed the setup steps above.
- Run the ingestion script to populate your MongoDB Atlas cluster with data.
- Run the vector indexing script to create a vector index.
- Finally, run the response generation script to see the results of your vector search queries.
## Troubleshooting
- Ensure that your MongoDB Atlas cluster is running and accessible.
- Check your Hugging Face API key for validity.
- Ensure that the `.env` file is correctly configured with your MongoDB connection string and Hugging Face API key.
- Make sure you have installed all necessary dependencies.
- Make sure your dataset path correctly set.
- Make sure you have added query & prompt correctly.


## Contributing
- Contributions are welcome! Please submit a pull request or open an issue if you find any bugs or have suggestions for improvements.
## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
## Getting Started
- Clone the repository.
- Set up your MongoDB Atlas cluster and environment variables.
- Install the required dependencies.
- Run the ingestion script to populate your database.
- Run the vector indexing script to create a vector index.
- Run the response generation script to generate responses based on the indexed data.


## Additional Resources
- [MongoDB Atlas Documentation](https://www.mongodb.com/docs/atlas/)
- [Hugging Face Documentation](https://huggingface.co/docs)
- [MongoDB Atlas CLI Documentation](https://www.mongodb.com/docs/atlas/cli/current/)
- [Hugging Face Transformers Documentation](https://huggingface.co/docs/transformers/)
- [MongoDB Atlas Vector Search Documentation](https://www.mongodb.com/docs/atlas/atlas-search/vector-search/)
## Deploy Atlas CLI
- [Deploy Atlas CLI](https://www.mongodb.com/docs/atlas/cli/current/atlas-cli-deploy/)
## Add Atlas Locally with vector search
- [Deploy atlas cli to use vector search locally](https://www.mongodb.com/docs/atlas/cli/current/atlas-cli-deploy-local/)
- [Add atlas vector search locally](https://www.mongodb.com/blog/post/introducing-local-development-experience-atlas-search-vector-search-atlas-cli)