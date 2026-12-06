// All the places the game knows about.
//
// To add a video: put a file called  <id>.mp4  (or .webm)  into  src/videos/
// e.g.  src/videos/rovaniemi.mp4
// The game only uses places that have a video, so you can add them one by one.
// To see which videos are found, open the game with  ?setup  on the end of the address.
//
// To add a new place, add a new line below: id (= video file name), name, country,
// lat, lng (right-click the place in any map to copy its coordinates), and a short fact.

export const LOCATIONS = [
  // ---- Santa & snowy places ----
  { id: 'rovaniemi', name: 'Santa Claus Village, Rovaniemi', country: 'Finland', lat: 66.5436, lng: 25.8473,
    fact: 'It sits right on the Arctic Circle, and you can meet Santa here all year round!' },
  { id: 'northpole', name: 'North Pole, Alaska', country: 'USA', lat: 64.7511, lng: -147.3494,
    fact: 'This is a real town! Its street lights are painted like candy canes.' },
  { id: 'santaclaus', name: 'Santa Claus, Indiana', country: 'USA', lat: 38.1209, lng: -86.9139,
    fact: 'A real town called Santa Claus gets thousands of letters for Santa every year.' },
  { id: 'tromso', name: 'Tromsø', country: 'Norway', lat: 69.6492, lng: 18.9553,
    fact: 'In winter the sun does not rise for weeks, but you can see the green Northern Lights.' },
  { id: 'reykjavik', name: 'Reykjavik', country: 'Iceland', lat: 64.1466, lng: -21.9426,
    fact: '13 Yule Lads visit children one by one. Kids put a shoe in the window for each one.' },
  { id: 'zermatt', name: 'Zermatt', country: 'Switzerland', lat: 46.0207, lng: 7.7491,
    fact: 'Petrol cars are not allowed here. People use little electric taxis and horse sleighs.' },

  // ---- Christmas markets & big trees ----
  { id: 'strasbourg', name: 'Christmas Market, Strasbourg', country: 'France', lat: 48.5819, lng: 7.7508,
    fact: 'Strasbourg calls itself the Capital of Christmas. Its market has been going since 1570!' },
  { id: 'nuremberg', name: 'Christkindlesmarkt, Nuremberg', country: 'Germany', lat: 49.4545, lng: 11.0775,
    fact: 'It is famous for Lebkuchen (gingerbread) and little people made from dried plums.' },
  { id: 'vienna', name: 'Rathausplatz Christmas Market, Vienna', country: 'Austria', lat: 48.2108, lng: 16.3591,
    fact: 'In front of the City Hall there is a market and even an ice-skating path.' },
  { id: 'salzburg', name: 'Salzburg', country: 'Austria', lat: 47.8095, lng: 13.0550,
    fact: 'The Christmas song "Silent Night" was first sung in a village near here in 1818.' },
  { id: 'prague', name: 'Old Town Square, Prague', country: 'Czechia', lat: 50.0875, lng: 14.4214,
    fact: 'Many Czech families eat fish (carp) for Christmas dinner. Some even keep it in the bath first!' },
  { id: 'tallinn', name: 'Town Hall Square, Tallinn', country: 'Estonia', lat: 59.4372, lng: 24.7453,
    fact: 'Tallinn says it put up one of the very first public Christmas trees, back in 1441.' },
  { id: 'copenhagen', name: 'Tivoli Gardens, Copenhagen', country: 'Denmark', lat: 55.6737, lng: 12.5681,
    fact: 'Tivoli is one of the oldest amusement parks in the world, and it opens for Christmas.' },
  { id: 'edinburgh', name: 'Princes Street Gardens, Edinburgh', country: 'Scotland, UK', lat: 55.9507, lng: -3.1960,
    fact: 'A giant Christmas market and a big wheel sit under Edinburgh Castle.' },
  { id: 'london', name: 'Trafalgar Square, London', country: 'UK', lat: 51.5080, lng: -0.1281,
    fact: 'Every year Norway sends London a huge Christmas tree to say thank you.' },
  { id: 'quebec', name: 'Old Quebec City', country: 'Canada', lat: 46.8123, lng: -71.2075,
    fact: 'It is the only walled city north of Mexico, so in the snow it looks like a fairy tale.' },
  { id: 'newyork', name: 'Rockefeller Center, New York City', country: 'USA', lat: 40.7587, lng: -73.9787,
    fact: 'The giant tree is covered in lights and topped with a huge crystal star.' },

  // ---- Summer Christmas & warm places ----
  { id: 'sydney', name: 'Bondi Beach, Sydney', country: 'Australia', lat: -33.8908, lng: 151.2743,
    fact: 'Christmas is in summer here! Many families eat Christmas lunch at the beach.' },
  { id: 'rio', name: 'Floating Christmas Tree, Rio de Janeiro', country: 'Brazil', lat: -22.9718, lng: -43.2102,
    fact: 'One of the biggest floating Christmas trees in the world sits on a lake here.' },
  { id: 'mexicocity', name: 'Zócalo, Mexico City', country: 'Mexico', lat: 19.4326, lng: -99.1332,
    fact: 'Families hold "posadas" parties and break star-shaped piñatas full of sweets.' },
  { id: 'sanfernando', name: 'Giant Lantern Festival, San Fernando', country: 'Philippines', lat: 15.0286, lng: 120.6895,
    fact: 'The Philippines has the longest Christmas season, starting in September!' },
  { id: 'singapore', name: 'Orchard Road, Singapore', country: 'Singapore', lat: 1.3048, lng: 103.8318,
    fact: 'It is hot all year, but the whole street is covered in sparkling Christmas lights.' },
  { id: 'christmasisland', name: 'Christmas Island', country: 'Australia', lat: -10.4475, lng: 105.6904,
    fact: 'It really is called Christmas Island! Millions of red crabs walk across the roads.' },

  // ---- Japan ----
  { id: 'sapporo', name: 'Odori Park, Sapporo', country: 'Japan', lat: 43.0600, lng: 141.3544,
    fact: 'Sapporo holds a German-style Christmas market in the park every year.' },
  { id: 'kobe', name: 'Kobe Luminarie', country: 'Japan', lat: 34.6877, lng: 135.1930,
    fact: 'Thousands of lights make a glowing tunnel you can walk through.' },
  { id: 'huistenbosch', name: 'Huis Ten Bosch, Sasebo', country: 'Japan', lat: 33.0864, lng: 129.7867,
    fact: 'A Dutch-style town in Nagasaki Prefecture covered in millions of lights.' },
]
