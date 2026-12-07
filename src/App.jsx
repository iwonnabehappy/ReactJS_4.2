import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(result => setPosts(result));

    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(result => setUsers(result));
  }, []);
  const getUserName = (userId) => {
    const found = users.filter(user => user.id === userId);
    return found.length > 0 ? found[0].name : 'Неизвестный автор';
  };
  return (
    <div className="App">
      <h1>Посты</h1>
      {posts.map(post => (
        <div className="post-card" key={post.id}>
          <div className="post-header">
            {getUserName(post.userId)}
          </div>
          <div className="post-body">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;