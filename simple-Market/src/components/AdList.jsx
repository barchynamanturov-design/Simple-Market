import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

function AdList() {
  const [ads, setAds] = useState([]);

  const getAds = async () => {
    const snapshot = await getDocs(collection(db, "ads"));
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setAds(data);
  };

  const deleteAd = async (id) => {
    await deleteDoc(doc(db, "ads", id));
    getAds();
  };

  useEffect(() => {
    getAds();
  }, []);

  return (
    <div>
      {ads.map((ad) => (
        <div key={ad.id}>
          <h3>{ad.title}</h3>
          <p>{ad.price}</p>

          <button onClick={() => deleteAd(ad.id)}>
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default AdList;