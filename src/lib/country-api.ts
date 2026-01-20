export const getAllCountry = async () => {
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/all?fields=name,cca2`,
    );

    if (!res.ok) {
      throw new Error("Error Occured in fetcing");
    }
    const data = await res.json();
    return data;
  } catch {
    console.log("Error fetching country");
  }
};
