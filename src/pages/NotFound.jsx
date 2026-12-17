import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>404 – Sidan finns inte</h1>
      <Link to="/">Tillbaka till startsidan</Link>
    </div>
  );
}

export default NotFound;
