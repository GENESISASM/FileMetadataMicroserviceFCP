var express = require('express');
var cors = require('cors');
require('dotenv').config()
var multer = require('multer');

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

const upload = multer({ storage: multer.memoryStorage() });

// FCC required route: POST /api/fileanalyse
// field name must be "upfile"
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(200).json({ error: 'No file uploaded' }); // FCC okay
  }

  const { originalname, mimetype, size } = req.file;

  // Response shape expected by FCC:
  // { name, type, size }
  res.json({
    name: originalname,
    type: mimetype,
    size: size
  });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});
