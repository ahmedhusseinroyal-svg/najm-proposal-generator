/* Reserved units + sheet-change events + counts (Unit Status /
   Notifications). Written by the sheet-sync engine on EVERY
   change; both Hub versions derive Reserved list, notification
   events and counts from this file. Do not edit by hand.
   Rule (Ahmed, 2026-12-20): unit removed = Reserved + notification
   + Unit Status row in BOTH versions automatically; returned =
   reopened + notification. Leaves tab silently after 20 days. */
window.UNITS_STATUS = {
 "reserved": [
  {
   "code": "MK-D02-A15",
   "project": "Monark",
   "price": 4120000,
   "reservedDate": "2026-12-20",
   "status": "reserved"
  },
  {
   "code": "NJ-B10-B13",
   "project": "NAJM",
   "price": 5628000,
   "area": 115,
   "reservedDate": "2026-12-31",
   "status": "reserved"
  },
  {
   "code": "NJ-C08-BL2",
   "project": "NAJM",
   "price": 16418000,
   "area": 285,
   "reservedDate": "2026-12-31",
   "status": "reserved"
  }
 ],
 "updated": "2026-12-31T22:01:35.493748+02:00",
 "counts": {
  "najm": 192,
  "monark": 131,
  "total": 323,
  "reserved": 3
 },
 "events": [
  {
   "id": "2026-12-31-unit-returned-MK-D04-B62",
   "kind": "returned",
   "code": "MK-D04-B62",
   "project": "Monark",
   "price": 9891000,
   "area": 175,
   "date": "2026-12-31"
  },
  {
   "id": "2026-12-31-unit-returned-MK-D03-B62",
   "kind": "returned",
   "code": "MK-D03-B62",
   "project": "Monark",
   "price": 10188000,
   "area": 175,
   "date": "2026-12-31"
  },
  {
   "id": "2026-12-31-unit-reserved-NJ-C08-BL2",
   "kind": "removed",
   "code": "NJ-C08-BL2",
   "project": "NAJM",
   "price": 16418000,
   "area": 285,
   "date": "2026-12-31"
  },
  {
   "id": "2026-12-31-unit-reserved-NJ-B10-B13",
   "kind": "removed",
   "code": "NJ-B10-B13",
   "project": "NAJM",
   "price": 5628000,
   "area": 115,
   "date": "2026-12-31"
  },
  {
   "id": "2026-12-29-units-added-MK-E19-A03",
   "kind": "added",
   "code": "MK-E19-A03",
   "project": "Monark",
   "price": 9509000,
   "area": 135,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-units-added-MK-E18-B54",
   "kind": "added",
   "code": "MK-E18-B54",
   "project": "Monark",
   "price": 15252000,
   "area": 280,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-units-added-MK-E17-B41",
   "kind": "added",
   "code": "MK-E17-B41",
   "project": "Monark",
   "price": 12548000,
   "area": 195,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-units-added-MK-E17-B04",
   "kind": "added",
   "code": "MK-E17-B04",
   "project": "Monark",
   "price": 17369000,
   "area": 280,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-units-added-MK-D04-A55",
   "kind": "added",
   "code": "MK-D04-A55",
   "project": "Monark",
   "price": 4307000,
   "area": 63,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-T36-X04",
   "kind": "price",
   "code": "MK-T36-X04",
   "project": "Monark",
   "price": 21171000,
   "oldPrice": 20554000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-T35-X03",
   "kind": "price",
   "code": "MK-T35-X03",
   "project": "Monark",
   "price": 20340000,
   "oldPrice": 19747000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E19-B61",
   "kind": "price",
   "code": "MK-E19-B61",
   "project": "Monark",
   "price": 10923000,
   "oldPrice": 10604000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E19-A14",
   "kind": "price",
   "code": "MK-E19-A14",
   "project": "Monark",
   "price": 11319000,
   "oldPrice": 10989000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E19-A12",
   "kind": "price",
   "code": "MK-E19-A12",
   "project": "Monark",
   "price": 10074000,
   "oldPrice": 9780000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E19-A11",
   "kind": "price",
   "code": "MK-E19-A11",
   "project": "Monark",
   "price": 10657000,
   "oldPrice": 10346000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-B62",
   "kind": "price",
   "code": "MK-E18-B62",
   "project": "Monark",
   "price": 9954000,
   "oldPrice": 9664000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-B61",
   "kind": "price",
   "code": "MK-E18-B61",
   "project": "Monark",
   "price": 10923000,
   "oldPrice": 10604000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-B22",
   "kind": "price",
   "code": "MK-E18-B22",
   "project": "Monark",
   "price": 10488000,
   "oldPrice": 10182000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-B13",
   "kind": "price",
   "code": "MK-E18-B13",
   "project": "Monark",
   "price": 7587000,
   "oldPrice": 7366000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-B05",
   "kind": "price",
   "code": "MK-E18-B05",
   "project": "Monark",
   "price": 8681000,
   "oldPrice": 8428000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A63",
   "kind": "price",
   "code": "MK-E18-A63",
   "project": "Monark",
   "price": 8105000,
   "oldPrice": 7868000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A62",
   "kind": "price",
   "code": "MK-E18-A62",
   "project": "Monark",
   "price": 9989000,
   "oldPrice": 9698000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A53",
   "kind": "price",
   "code": "MK-E18-A53",
   "project": "Monark",
   "price": 8571000,
   "oldPrice": 8321000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A42",
   "kind": "price",
   "code": "MK-E18-A42",
   "project": "Monark",
   "price": 10620000,
   "oldPrice": 10310000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A33",
   "kind": "price",
   "code": "MK-E18-A33",
   "project": "Monark",
   "price": 8622000,
   "oldPrice": 8370000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A23",
   "kind": "price",
   "code": "MK-E18-A23",
   "project": "Monark",
   "price": 8545000,
   "oldPrice": 8296000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A14",
   "kind": "price",
   "code": "MK-E18-A14",
   "project": "Monark",
   "price": 10779000,
   "oldPrice": 10465000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A12",
   "kind": "price",
   "code": "MK-E18-A12",
   "project": "Monark",
   "price": 10377000,
   "oldPrice": 10074000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A11",
   "kind": "price",
   "code": "MK-E18-A11",
   "project": "Monark",
   "price": 10977000,
   "oldPrice": 10657000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A04",
   "kind": "price",
   "code": "MK-E18-A04",
   "project": "Monark",
   "price": 8919000,
   "oldPrice": 8659000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E18-A02",
   "kind": "price",
   "code": "MK-E18-A02",
   "project": "Monark",
   "price": 11756000,
   "oldPrice": 11413000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B65",
   "kind": "price",
   "code": "MK-E17-B65",
   "project": "Monark",
   "price": 11312000,
   "oldPrice": 10982000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B63",
   "kind": "price",
   "code": "MK-E17-B63",
   "project": "Monark",
   "price": 7901000,
   "oldPrice": 7670000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B62",
   "kind": "price",
   "code": "MK-E17-B62",
   "project": "Monark",
   "price": 10766000,
   "oldPrice": 10452000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B61",
   "kind": "price",
   "code": "MK-E17-B61",
   "project": "Monark",
   "price": 11815000,
   "oldPrice": 11470000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B53",
   "kind": "price",
   "code": "MK-E17-B53",
   "project": "Monark",
   "price": 8359000,
   "oldPrice": 8115000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B51",
   "kind": "price",
   "code": "MK-E17-B51",
   "project": "Monark",
   "price": 12477000,
   "oldPrice": 12113000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B35",
   "kind": "price",
   "code": "MK-E17-B35",
   "project": "Monark",
   "price": 12030000,
   "oldPrice": 11679000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B33",
   "kind": "price",
   "code": "MK-E17-B33",
   "project": "Monark",
   "price": 8407000,
   "oldPrice": 8162000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B32",
   "kind": "price",
   "code": "MK-E17-B32",
   "project": "Monark",
   "price": 11441000,
   "oldPrice": 11107000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B31",
   "kind": "price",
   "code": "MK-E17-B31",
   "project": "Monark",
   "price": 12548000,
   "oldPrice": 12182000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B25",
   "kind": "price",
   "code": "MK-E17-B25",
   "project": "Monark",
   "price": 11493000,
   "oldPrice": 11158000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B24",
   "kind": "price",
   "code": "MK-E17-B24",
   "project": "Monark",
   "price": 8546000,
   "oldPrice": 8297000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B23",
   "kind": "price",
   "code": "MK-E17-B23",
   "project": "Monark",
   "price": 8334000,
   "oldPrice": 8091000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B22",
   "kind": "price",
   "code": "MK-E17-B22",
   "project": "Monark",
   "price": 11344000,
   "oldPrice": 11013000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B15",
   "kind": "price",
   "code": "MK-E17-B15",
   "project": "Monark",
   "price": 11009000,
   "oldPrice": 10688000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B13",
   "kind": "price",
   "code": "MK-E17-B13",
   "project": "Monark",
   "price": 8207000,
   "oldPrice": 7967000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B12",
   "kind": "price",
   "code": "MK-E17-B12",
   "project": "Monark",
   "price": 11185000,
   "oldPrice": 10859000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-E17-B03",
   "kind": "price",
   "code": "MK-E17-B03",
   "project": "Monark",
   "price": 9221000,
   "oldPrice": 8952000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-D04-B64",
   "kind": "price",
   "code": "MK-D04-B64",
   "project": "Monark",
   "price": 7060000,
   "oldPrice": 6854000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-D04-B61",
   "kind": "price",
   "code": "MK-D04-B61",
   "project": "Monark",
   "price": 7116000,
   "oldPrice": 6908000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-D04-B31",
   "kind": "price",
   "code": "MK-D04-B31",
   "project": "Monark",
   "price": 7277000,
   "oldPrice": 7065000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-D04-B21",
   "kind": "price",
   "code": "MK-D04-B21",
   "project": "Monark",
   "price": 7215000,
   "oldPrice": 7004000,
   "date": "2026-12-29"
  },
  {
   "id": "2026-12-29-price-change-MK-D04-B04",
   "kind": "price",
   "code": "MK-D04-B04",
   "project": "Monark",
   "price": 7596000,
   "oldPrice": 7374000,
   "date": "2026-12-29"
  }
 ]
};
