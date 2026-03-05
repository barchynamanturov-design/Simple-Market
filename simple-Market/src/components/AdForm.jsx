import { useState } from "react";

function AdForm({ addAd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAd = {
      title: title,
      price: Number(price)
    };

    addAd(newAd);

    setTitle("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Add Ad</button>
    </form>
  );
}

export default AdForm;