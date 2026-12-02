// import './App.css'
// import { useState } from 'react';

// import React from 'react'

// const App = () => {
//   const [username, setUsername] = useState("");
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function searchUser(e) {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
//       const res = await fetch(url);

//       if (!res.ok) {
//         throw new Error("User not found");
//       }

//       const data = await res.json();
//       setUser(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <>
//       <div className="container">
//         <h1>Github Profile Viewer</h1>
//         <form action="">
//           <input type="search" name="" id=""
//             onChange={(e) => setUsername(e.target.value)} />
//           <button>Search</button>
//         </form>

//         <div className="profile">
//           {user && (
//             <div className="profile-data">
//               <img src={user.avatar_url} alt="" />
//               <h2>{user.login}</h2>
//               <h2>{user.name}</h2>
//               <a href={user.html_url} target="_blank">View Github Profle</a>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   )
// }

// export default App

import "./App.css";
import { useState } from 'react';

const App = () => {
  const [selected, subSelected] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repo, setRepo] = useState([]);


  async function searchUser(e) {
    e.preventDefault();
    setUser(null);
    try {
      setLoading(true);
      let url = `https://api.github.com/users/${encodeURIComponent(selected)}`;
      const res = await fetch(url)
      if (!res.ok) throw new Error("user not found");
      const data = await res.json();
      setUser(data)

      let url2 = `https://api.github.com/users/${encodeURIComponent(selected)}/repos`;
      const res2 = await fetch(url2);
      if (!res2.ok) throw new Error("user not found");
      const data2 = await res2.json();
      setRepo(data2);
      console.log(data2);
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }
  return <>
    <div>
      <h1>github profile viewer</h1>
      <form onSubmit={searchUser}>
        <input type="search" value={selected} onChange={(e) => subSelected(e.target.value)} />
        <button>search</button>
      </form>

      <div>
        {user && (
          <div>
            <img src={user.avatar_url} alt="github avatar" />
            <h2>{user.login}</h2>
            <p>{user.name}</p>
            <p>{user.bio}</p>
            <p>Followers: {user.followers}</p>
            <p>Following: {user.following}</p>
            <a href={user.html_url} target="_blank">See the id</a>
          </div>
        )}
      </div>

        <div className="repo">
          {
            repo.length>0 && (
              <div>
                <h1>Repository Detait</h1>
                {repo.map((val) => (
                    <div><a href={val.html_url} target="_blank">{val.name}</a></div>
                ))}
              </div>
            )
          }
        </div>

    </div>
  </>
}

export default App;