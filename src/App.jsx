// // import React from 'react'
// // import Products from './Products'

// // function formateName(user){
// //   return user.firstNmae+' '+user.lastName
// // }


// // const App = () => {

// //   const user={
// //     firstNmae:"vishnu",
// //     lastName:"Vemula",
// //     imageUrl:'https://picsum.photos/200/300'
// //   }

// //   return (
// //     <div>

// //       <h1>Hello this {formateName(user)}</h1> <br />

// //       {/* <img src={user.imageUrl} alt="image" /> */}
// //     <Products/>

// //     </div>
// //   )
// // }

// // export default App


// import { useState } from "react";

// function App() {
//   const [prompt, setPrompt] = useState("");
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [response, setResponse] = useState("");

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!file || !prompt) {
//       alert("Please enter text and upload a file.");
//       return;
//     }
//     setLoading(true);

//     try {
//       // 1️⃣ Get pre-signed URL from backend
//       const res = await fetch("http://localhost:8000/get-presigned-url", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           filename: file.name,
//           content_type: file.type,
//         }),
//       });
//       const { url, fields } = await res.json();

//       // 2️⃣ Upload file to S3
//       const formData = new FormData();
//       Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
//       formData.append("file", file);
//       await fetch(url, { method: "POST", body: formData });

//       // 3️⃣ Call backend orchestration API
//       const fileUrl = `${url}/${fields.key}`;
//       const resp = await fetch("http://localhost:8000/orchestrate", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           prompt,
//           file_url: fileUrl,
//         }),
//       });

//       const data = await resp.json();
//       setResponse(data.result);
//     } catch (err) {
//       console.error("Upload error:", err);
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="flex flex-col items-center min-h-screen bg-gray-100 py-10">
//       <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
//         <h1 className="text-2xl font-bold mb-4 text-center">
//           Multi-Agent Orchestration Demo
//         </h1>
//         <form onSubmit={handleUpload} className="space-y-4">
//           <textarea
//             className="w-full border rounded-lg p-3"
//             placeholder="Enter your query..."
//             value={prompt}
//             onChange={(e) => setPrompt(e.target.value)}
//           />
//           <input
//             type="file"
//             accept=".pdf,.doc,.txt"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="w-full border p-2 rounded-lg"
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg w-full"
//           >
//             {loading ? "Processing..." : "Submit"}
//           </button>
//         </form>

//         {response && (
//           <div className="mt-6 bg-gray-50 border rounded-lg p-4">
//             <h2 className="text-lg font-semibold mb-2">Response:</h2>
//             <p className="whitespace-pre-wrap">{response}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;


import React from 'react'
import Test from './hooks/useEffect/Test'
import NavigationBar from './routing/NavigationBar'
import RoutingPage from './routing/RoutingPage'

const App = () => {
  return (
    <div>
      {/* <NavigationBar/> */}
      <RoutingPage />
    </div>
  )
}

export default App