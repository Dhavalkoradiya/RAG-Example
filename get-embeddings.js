import { pipeline } from '@xenova/transformers';

// npm i @huggingface/transformers
// import { pipeline } from '@huggingface/transformers';

// Allocate pipeline
// const pipe = await pipeline('feature-extraction', 'Xenova/nomic-embed-text-v1');

// Function to generate embeddings for a given data source
export async function getEmbedding(data) {
    // const embedder = await pipeline('feature-extraction', 'Xenova/nomic-embed-text-v1');
    const embedder = await pipeline('feature-extraction', 'Xenova/nomic-embed-text-v1');

    const results = await embedder(data, { pooling: 'mean', normalize: true });
    return Array.from(results.data);
}
