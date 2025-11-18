console.log(" api.js laddades");

// Basadress
export const API = (() => {
  const BASE = import.meta.env.VITE_API_BASE || "https://localhost:7219";

  console.log(" API-basadress:", BASE);

  //  Hämta hela menyn
  async function getMenuItems() {
    const res = await fetch(`${BASE}/api/Menu`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Fel vid hämtning av meny: ${res.status} ${text}`);
    }
    return res.json();
  }

  //  Hämta populära rätter
  async function getPopularMenu() {
    const res = await fetch(`${BASE}/api/Menu/popular`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Fel vid hämtning av populära rätter: ${res.status} ${text}`);
    }
    return res.json();
  }

  //  Skapa bokning
  async function createBooking({ date, time, guests, customer }) {
    console.log(">>> createBooking anropas");

    const startTime = `${date}T${time}:00`;

    const payload = {
      tableId_FK: 1, //Hårdkodat
      guest: guests,
      startTime,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
    };

    console.log(" Skickar bokning:", JSON.stringify(payload, null, 2));
    console.log(" Till URL:", `${BASE}/api/Booking`);

    const res = await fetch(`${BASE}/api/Booking`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const responseText = await res.text();
    console.log(" Respons från API:", res.status, responseText);

    if (!res.ok) {
      throw new Error(`Fel vid bokning: ${res.status} - ${responseText}`);
    }

    // Försök tolka som JSON, annars returnera text
    try {
      return JSON.parse(responseText);
    } catch {
      return responseText;
    }
  }

  //  Hämta lediga bord
async function getAvailableTables(date, time, guests) {
  const startTime = `${date}T${time}:00`;

  const url = `${BASE}/api/Booking/available?startTime=${encodeURIComponent(startTime)}&guests=${guests}`;
  console.log("Hämtar lediga bord:", url);

      console.log("STARTTIME SOM SKICKAS:", startTime);
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Fel vid hämtning av lediga bord: ${res.status} ${text}`);
  }

  const tables = await res.json();
  console.log("Lediga bord:", tables);
  return tables;
}

  return { getMenuItems, getPopularMenu, createBooking, getAvailableTables };
})();
