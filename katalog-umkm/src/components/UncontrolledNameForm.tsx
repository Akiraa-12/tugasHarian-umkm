// import React, { useRef } from 'react';

// function UncontrolledNameForm() {
//   const nameInputRef = useRef(null); 

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     alert('Nama yang disubmit (Uncontrolled): ' + nameInputRef.current.value);
//     nameInputRef.current.value = ''; 
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Uncontrolled Component</h2>
//       <label>
//         Nama:
//         <input type="text" ref={nameInputRef} defaultValue="John Doe" /> 
//       </label>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default UncontrolledNameForm;

import React, { useRef } from 'react';

function UncontrolledNameForm() {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // ref.current bisa null, jadi perlu dicek dulu agar aman di TypeScript
    if (!nameInputRef.current) return;

    alert('Nama yang disubmit (Uncontrolled): ' + nameInputRef.current.value);
    nameInputRef.current.value = '';
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Uncontrolled Component</h2>
      <label>
        Nama:
        <input type="text" ref={nameInputRef} defaultValue="John Doe" />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledNameForm;