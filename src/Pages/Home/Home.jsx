import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

function Home() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const apiResponse = await axios.get(
        "https://dragonball-api.com/api/characters?limit=20"
      );
      const list = Array.isArray(apiResponse.data?.items)
        ? apiResponse.data.items
        : Array.isArray(apiResponse.data)
        ? apiResponse.data
        : [];

      const formatted = list.map((char) => ({
        id: char.id,
        name: char.name,
        image: char.image,
        info: `${char.race || "Saiyan"} - Ki: ${char.ki || "N/A"}`,
      }));

      setCharacters(formatted);
      setError(null);
    } catch (err) {
      console.error("Error fetching Dragon Ball data:", err);
      setError("Failed To Load Dragon Ball Characters.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <Greetings pageTitle="Home" name="Universe 7" />
      <h2>Dragon Ball Characters</h2>
      <Cards items={characters} loading={loading} error={error} />
    </>
  );
}

export default Home;