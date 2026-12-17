import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

function Contact() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const apiResponse = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0"
      );
      const results = Array.isArray(apiResponse.data?.results)
        ? apiResponse.data.results
        : [];

      const detailed = await Promise.all(
        results.map(async (poke, idx) => {
          const detailRes = await axios.get(poke.url);
          const id = detailRes.data?.id ?? idx + 1;
          const mainType = detailRes.data?.types?.[0]?.type?.name || "pokemon";
          const artwork =
            detailRes.data?.sprites?.other?.["official-artwork"]?.front_default ||
            detailRes.data?.sprites?.front_default ||
            "";

          return {
            id,
            name: poke.name,
            image: artwork,
            info: `Type: ${mainType}`,
          };
        })
      );

      setPokemonList(detailed);
      setError(null);
    } catch (err) {
      console.error("Error fetching Pokémon data:", err);
      setError("Failed To Load Pokémon Characters.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <Greetings pageTitle="Contact" name="Pokémon World" />
      <h2>Pokémon Characters</h2>
      <Cards items={pokemonList} loading={loading} error={error} />
    </>
  );
}

export default Contact;