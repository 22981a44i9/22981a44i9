const express = require('express');
const validUrl = require('valid-url');
const shortid = require('shortid');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
const urlDatabase = {};
const baseUrl = `http://localhost:${PORT}`;
app.post('/shorten', (req, res) => {
    const { longUrl } = req.body;

    // Validate the URL
    if (!validUrl.isUri(longUrl)) {
        return res.status(401).json('Invalid URL');
    }
    const shortId = shortid.generate();
    const shortUrl = `${baseUrl}/${shortId}`;
    urlDatabase[shortId] = longUrl;
    res.json({ shortUrl });
});
app.get('/:shortId', (req, res) => {
    const { shortId } = req.params;
    const longUrl = urlDatabase[shortId];

    if (longUrl) {
        return res.redirect(longUrl);
    } else {
        return res.status(404).json('URL not found');
    }
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
