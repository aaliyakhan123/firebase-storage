import { useDispatch } from "react-redux";
import { deleteFile } from "../features/fileSlice";

function FileCard({ file }) {

  const dispatch = useDispatch();

  return (

    <div className="fileCard">

      <div>
        <div className="fileName">{file.name}</div>
        <div className="category">{file.category}</div>
        <a href={file.url} target="_blank" rel="noreferrer" className="download">
          Download
        </a>
      </div>

      <button
        className="deleteBtn"
        onClick={() => dispatch(deleteFile(file.name))}
      >
        Delete
      </button>

    </div>

  );
}

export default FileCard;