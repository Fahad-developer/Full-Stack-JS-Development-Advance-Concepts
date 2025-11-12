const express = require('express');
const fs = require('fs');
const app = express();


// File Upload API (Writable Stream)


app.post('/upload', (req, res) => {
  // 1. Writable Stream create kar rahe hain jisme client ka data store hoga
  const writeStream = fs.createWriteStream('./uploaded-file.txt');

  // 2. req ek Readable Stream hai (client ka data)
  //    Pipe lagake data directly server file me write kar rahe hain
  req.pipe(writeStream);

  // 3. Jab poora data write ho jaye, finish event fire hota hai
  writeStream.on('finish', () => {
    res.send('File uploaded successfully!');
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
