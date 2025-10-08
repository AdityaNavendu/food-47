import React, { useEffect } from "react";
import "./Add.css";
import { assets } from "../../assets/admin_assets/assets";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const Add = () => {
  const url = "http://localhost:5000";
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "salad",
  });
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  useEffect(() => {
    console.log(data);
  }, [data]);
  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    formData.append("image", image);
    console.log("submitted");
    const res = await axios.post(`${url}/api/food/add`, formData);
    if (res.data.success) {
      setData({
        name: "",
        description: "",
        price: "",
        category: "salad",
      });
      setImage(false);
      toast.success(res.data.message);
    } else {
      toast.error(res.data.message);
    }
  };

  return (
    <div className="add">
      <form action="" className="flex-col" onSubmit={onSubmitHandler}>
        <div className="flex-col add-image-upload">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="upload"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
          {image && (
            <span className="add-image-size">
              Size: {(image.size / 1024).toFixed(2)} KB
            </span>
          )}
        </div>
        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Enter Product Name"
          />
        </div>
        <div className="add-product-description flex-col">
          <p>Product Description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Enter Product Description"
          ></textarea>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Category</p>
            <select onChange={onChangeHandler} name="category">
              <option value="salad">salad</option>
              <option value="rolls">rolls</option>
              <option value="deserts">deserts</option>
              <option value="sandwich">sandwich</option>
              <option value="cakes">cakes</option>
              <option value="veg">veg</option>
              <option value="pasta">pasta</option>
              <option value="noodles">noodles</option>
            </select>
          </div>
          <div className="add-price flex-col">
            <p>Price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              name="price"
              min="0"
              step="0.01"
              placeholder="Enter Price"
            />
          </div>
        </div>
        <button onClick={onSubmitHandler} className="add-product-btn" type="submit">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default Add;
