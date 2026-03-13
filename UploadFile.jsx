import { useDispatch } from "react-redux";
import { addFile } from "../features/fileSlice";
import { useState } from "react";
import { database } from "../firebase/firebaseConfig";
import { ref, push } from "firebase/database";

function UploadFile() {

  const dispatch = useDispatch();
  const [category, setCategory] = useState("Personal");


  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {

      const fileData = {
        name: file.name,
        url: URL.createObjectURL(file),
        category: category,
        date: new Date().toLocaleString()
      };

      dispatch(addFile(fileData));

   push(ref(database, "files"), fileData);
    }
  };

  return (
    <div className="uploadBox">

      <h3>Upload Document</h3>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Personal</option>
        <option>Academic</option>
        <option>Office</option>
        <option>Certificates</option>
      </select>

      <br /><br />

      <input type="file" onChange={handleUpload} />

    </div>
  );
}

export default UploadFile;


