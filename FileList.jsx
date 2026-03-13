import { useSelector } from "react-redux";
import FileCard from "./FileCard";

function FileList() {

  const files = useSelector((state) => state.files.files);

  return (
    <div className="fileList">

      <h3>All Documents</h3>

      {files.length === 0 && <p>No documents uploaded yet</p>}

      {files.map((file, i) => (
        <FileCard key={i} file={file} />
      ))}

    </div>
  );
}

export default FileList;