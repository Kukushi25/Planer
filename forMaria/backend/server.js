const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); 

const app = express();
const PORT = 5000;

const Post = require('./post');
const db = 'mongodb://localhost:27017/PleaseDontTouch';

app.use(cors());
app.use(express.json());

const createPath = (page) => path.resolve(__dirname, 'ejs-views', `${page}.ejs`);


mongoose
  .connect(db)
  .then((res) => console.log('Connected to DB'))
  .catch((error) => console.log(error));


app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }); // Новые сначала
    res.json(posts);
  } catch (error) {
    console.error('Ошибка при получении постов:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.delete('/api/data',(req,res)=>{
  const {id}= req.body
  Post
    .findByIdAndDelete(`${id}`)
    .then((result)=>{
      res.status(201).json({ 
        message: 'Данные сохранены!', 
        data: result 
      });
    })
    .catch((err)=>{
      console.log('удалить не получилось')
    })
}

)


app.post('/api/data', (req, res) => { 
  const { text } = req.body;
  const { date } = req.body;

  console.log( req.body)
  const post = new Post({
    text: text,
    date: date,
  });
  console.log(post)
  post
    .save()
    .then((result) => {
      res.status(201).json({ 
        message: 'Данные сохранены!', 
        data: result 
      });
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ 
        error: 'Ошибка при сохранении' 
      });
    });
});

app.listen(PORT, (error) => {
  error ? console.log(error) : console.log(`Server listening on port ${PORT}`);
});