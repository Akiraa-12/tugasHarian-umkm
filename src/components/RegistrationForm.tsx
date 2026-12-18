// import React, { useState } from 'react';

// function RegistrationForm() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleSubmit = (event) => {
//     event.preventDefault(); // Mencegah refresh halaman
//     console.log('Username:', username);
//     console.log('Password:', password);
//     alert(`Pendaftaran berhasil untuk username: ${username}`);
//     // Di sini Anda bisa mengirim data ke API
//     setUsername('');
//     setPassword('');
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Formulir Pendaftaran</h2>
//       <div>
//         <label>
//           Username:
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//         </label>
//       </div>
//       <div>
//         <label>
//           Password:
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </label>
//       </div>
//       <button type="submit">Daftar</button>
//     </form>
//   );
// }

// export default RegistrationForm;

import React, { useState } from 'react';

function RegistrationForm() {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Mencegah refresh halaman
    console.log('Username:', username);
    console.log('Password:', password);
    alert(`Pendaftaran berhasil untuk username: ${username}`);
    // Di sini Anda bisa mengirim data ke API
    setUsername('');
    setPassword('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulir Pendaftaran</h2>
      <div>
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={handleUsernameChange}
          />
        </label>
      </div>
      <div>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </label>
      </div>
      <button type="submit">Daftar</button>
    </form>
  );
}

export default RegistrationForm;