const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the dist directory (must be before other routes)
app.use(express.static(path.join(__dirname, '../dist')));

// Store rendered pages in memory (in production, use Redis or database)
const renderedPages = new Map();

// Generate unique ID for sharing
function generateId() {
    return Math.random().toString(36).substring(2, 10) + 
           Math.random().toString(36).substring(2, 10);
}

// Parse repository URL to extract platform and repo info
function parseRepoUrl(url) {
    const githubMatch = url.match(/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/.*)?$/);
    const gitflicMatch = url.match(/gitflic\.ru\/user\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/.*)?$/);
    const gitverseMatch = url.match(/gitverse\.ru\/([^/]+)\/([^/]+?)(?:\.git)?(?:\/.*)?$/);
    
    if (githubMatch) {
        return { platform: 'github', owner: githubMatch[1], repo: githubMatch[2] };
    } else if (gitflicMatch) {
        return { platform: 'gitflic', owner: gitflicMatch[1], repo: gitflicMatch[2] };
    } else if (gitverseMatch) {
        return { platform: 'gitverse', owner: gitverseMatch[1], repo: gitverseMatch[2] };
    }
    
    throw new Error('Unsupported Git platform. Supported: GitHub, GitFlic, GitVerse');
}

// Get raw file URL based on platform
function getRawUrl(platform, owner, repo, branch = 'main', filePath = '') {
    switch (platform) {
        case 'github':
            return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
        case 'gitflic':
            return `https://gitflic.ru/user/${owner}/${repo}/raw/${branch}/${filePath}`;
        case 'gitverse':
            return `https://gitverse.ru/${owner}/${repo}/raw/${branch}/${filePath}`;
        default:
            throw new Error('Unsupported platform');
    }
}

// API: Render repository content
app.post('/api/render', async (req, res) => {
    try {
        const { repoUrl, branch = 'main', filePath = '' } = req.body;
        
        if (!repoUrl) {
            return res.status(400).json({ error: 'Repository URL is required' });
        }
        
        const repoInfo = parseRepoUrl(repoUrl);
        const rawUrl = getRawUrl(repoInfo.platform, repoInfo.owner, repoInfo.repo, branch, filePath);
        
        // Fetch the file content
        const response = await fetch(rawUrl);
        
        if (!response.ok) {
            return res.status(404).json({ error: 'File not found or repository is private' });
        }
        
        const content = await response.text();
        const contentType = response.headers.get('content-type') || 'text/plain';
        
        // Generate shareable ID
        const shareId = generateId();
        
        // Store rendered content
        renderedPages.set(shareId, {
            content,
            contentType,
            repoUrl,
            branch,
            filePath,
            createdAt: new Date().toISOString()
        });
        
        res.json({
            shareId,
            shareUrl: `${process.env.BASE_URL || 'http://localhost:' + PORT}/view/${shareId}`,
            rawUrl,
            platform: repoInfo.platform
        });
        
    } catch (error) {
        console.error('Render error:', error);
        res.status(500).json({ error: error.message || 'Failed to render repository content' });
    }
});

// API: Get rendered page by share ID
app.get('/api/view/:shareId', (req, res) => {
    const { shareId } = req.params;
    const page = renderedPages.get(shareId);
    
    if (!page) {
        return res.status(404).json({ error: 'Page not found' });
    }
    
    res.json(page);
});

// Serve rendered content
app.get('/view/:shareId', (req, res) => {
    const { shareId } = req.params;
    const page = renderedPages.get(shareId);
    
    if (!page) {
        return res.status(404).send('Page not found');
    }
    
    res.set('Content-Type', page.contentType);
    res.send(page.content);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'GitGG API is running' });
});

// Handle SPA routing - serve index.html for all other routes (must be last)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`GitGG server running on port ${PORT}`);
    console.log(`Supported platforms: GitHub, GitFlic, GitVerse`);
});
