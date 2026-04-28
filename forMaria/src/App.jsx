import { useState, useEffect } from 'react';
import './App.css';
import Pomodoro from './Pomodoro';


export default function App() {
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [posts, setPosts] = useState([]);

  const applyTheme = (themeName) => {
    document.documentElement.setAttribute('theme', themeName);
    localStorage.setItem('theme', themeName);
  };

  // Загружаем записи из базы при первом рендере
  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    // Если есть сохраненная тема - применяем ее, иначе светлую
    if (savedTheme === 'dark') {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/posts');
      if (response.ok) {
        const data = await response.json({date});
        setPosts(data);
      }
    } catch (error) {
      console.error('Ошибка при загрузке записей:', error);
    }
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, date }),
      });
      
      if (response.ok) {
        setDate('')
        setText(''); // Очищаем поле
        fetchPosts(); // Обновляем список
      }
    } catch (error) {
      console.error('Ошибка:', error);
    }
  };

  const handleDelete = async(e)=>{
    const id = e.target.parentElement.id
    e.preventDefault();

    try{
      const response= await fetch('http://localhost:5000/api/data',{
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),

      });

      if (response.ok) {
        fetchPosts(); 
      }
    } catch (error) {
      console.error('Ошибка:', error);
    }
  };

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  };

  return (
    <div className='Wrapper'>
      <div className="container">
        <button className='SwitchButton' onClick={toggleTheme}>Тема</button>
        <form onSubmit={handleSubmit} className="form">
          <h2>Add a task</h2>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)}
            required
            placeholder="Enter text..."
          />
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button type="submit">Add</button>
          
        </form>

        <div className="posts">
          <h2> Task list ({posts.length})</h2>
        
          {posts.length === 0 ? (
            <p>Записей пока нет</p>
          ) : (
            <ul>
              {posts.map((post) => (
                <li id={post._id}>
                  <div className="post-text">{post.text}</div>
                  <div className="post-date">{new Date(post.date).toLocaleDateString()}</div>
                  <button className='del' onClick={(e)=>handleDelete(e)}>X</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="Pomodoro">
            <Pomodoro/>
      </div>
    </div>
    
  );
}