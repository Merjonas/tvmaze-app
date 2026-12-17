import { useParams } from "react-router-dom";

function ItemDetail() {
  const { id } = useParams();
  return <h1>Detaljvy för serie {id}</h1>;
}

export default ItemDetail;
