import UploadFile from "../components/UploadFile";
import FileList from "../components/FileList";
import "../App.css";

function Dashboard(){

  return(

    <div className="container">

      <h2 className="title">Digital Document Manager</h2>

      <div className="card">
        <UploadFile/>
      </div>

      <div className="card">
        <FileList/>
      </div>

    </div>

  )
}

export default Dashboard;