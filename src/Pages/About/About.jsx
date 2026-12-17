import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

const LION_KING_NAMES = [
  "Simba", "Nala", "Mufasa", "Scar", "Timon", "Pumbaa",
  "Rafiki", "Zazu", "Sarabi", "Sarafina", "Shenzi", "Banzai",
  "Ed", "Kiara", "Kovu", "Zira", "Vitani", "Nuka",
  "Kion", "Bunga", "Fuli", "Beshte", "Ono", "Janja",
  "Ma", "Uncle Max", "Makini", "Rani", "Baliyo",
];

let cachedLionKing = null;

function About() {
  const [characters, setCharacters] = useState(cachedLionKing || []);
  const [loading, setLoading] = useState(!cachedLionKing);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    if (cachedLionKing) return;

    try {
      setLoading(true);
      const apiResponse = await axios.get(
        "https://api.disneyapi.dev/character?films=The%20Lion%20King&pageSize=100"
      );
      const list = Array.isArray(apiResponse.data?.data)
        ? apiResponse.data.data
        : apiResponse.data?.data
        ? [apiResponse.data.data]
        : [];

      const seenNames = new Set();

      const formatted = list
        .filter((char) => {
          if (!char.imageUrl) return false;

          const nameLower = (char.name || "").toLowerCase();
          const filmsText = (char.films || []).join(" ").toLowerCase();

          if (
            nameLower.includes("2019") ||
            nameLower.includes("live-action") ||
            nameLower.includes("cgi")
          ) {
            return false;
          }
          if (
            filmsText.includes("2019") &&
            !filmsText.includes("the lion king ii") &&
            !filmsText.includes("the lion king 1½")
          ) {
            return false;
          }

          const matchedName = LION_KING_NAMES.find((n) =>
            nameLower.includes(n.toLowerCase())
          );
          if (!matchedName || seenNames.has(nameLower)) {
            return false;
          }

          seenNames.add(nameLower);
          return true;
        })
        .slice(0, 20)
        .map((char) => ({
          id: char._id,
          name: char.name,
          image: char.imageUrl,
          info: "The Lion King",
        }));

      cachedLionKing = formatted; // I-save sa cache
      setCharacters(formatted);
      setError(null);
    } catch (err) {
      console.error("Error fetching The Lion King data:", err);
      setError("Failed To Load The Lion King Characters.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <Greetings pageTitle="About" name="Pride Lands" />
      <h2>The Lion King Characters</h2>
      <Cards items={characters} loading={loading} error={error} />
    </>
  );
}

export default About;