import fs from 'node:fs/promises';
import path from 'node:path';

// Read JSON data from a file
export async function readJson(filePath, fallback) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);

    } catch (error) {
        if (error.code === 'ENOENT') {
            return fallback;
        }

        if (error instanceof SyntaxError) {
            throw new Error(`Invalid JSON in ${filePath}. Please check the file.`);
        }

        throw error;
    }
}

// Write JSON data safely using a temporary file
export async function writeJson(filePath, data) {
    const directory = path.dirname(filePath);
    const tempPath = `${filePath}.tmp`;

    await fs.mkdir(directory, { recursive: true });

    try {
        const jsonData = JSON.stringify(data, null, 4);

        await fs.writeFile(tempPath, jsonData, 'utf8');
        await fs.rename(tempPath, filePath);

    } catch (error) {
        await fs.rm(tempPath, { force: true });
        throw error;
    }
}