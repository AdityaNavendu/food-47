import React from "react";
import "./List.css";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
const List = () => {
  const url = "http://localhost:5000";

  const [list, setList] = useState([]);
  const fetchList = async () => {
    const res = await axios.get(`${url}/api/food/list`);
    if (res.data.success) {
      setList(res.data.data);
    } else {
      toast.error("error");
    }
  };
  const removefood = async (id) => {
    const res = await axios.delete(`${url}/api/food/delete/` + id); 
    if (res.data.success) {
      toast.success("item deleted");
      fetchList();
    }   else {
      toast.error("error");
    } 
  };
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div className="list flex-col add">
      <h1>List of items</h1>
      <div className="list-table">
        <div className="title list-table-format">
          <b>image</b>
          <b>name</b>
          <b>price</b>
          <b>category</b>
          <b>action</b>
        </div>
        {list.map((item,index) => (
          <div key={index} className="list-table-format">
            <img src={`${url}/images/`+item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.price}</p>
            <p>{item.category}</p>
            <button onClick={() => removefood(item._id)}> delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
