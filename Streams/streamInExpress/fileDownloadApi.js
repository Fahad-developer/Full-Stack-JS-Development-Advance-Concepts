const express = require('express');
const fs = require('fs');
const app = express();


// File Download API (Readable Stream)


app.get('/download', (req, res) => {
  // 1. Readable Stream create kar rahe hain 'bigfile.zip' se
  const fileStream = fs.createReadStream('./bigfile.zip');

  // 2. Client ko file download ke liye headers set kar rahe hain
  res.setHeader('Content-Disposition', 'attachment; filename=bigfile.zip');

  // 3. Pipe lagate hain: readStream ka data directly response me bhej rahe hain
  //    Data chunk by chunk client ko send hota hai → memory efficient
  fileStream.pipe(res);
});

app.listen(3000, () => console.log('Server running on port 3000'));

