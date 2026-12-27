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
   "code": "MK-D03-B62",
   "project": "Monark",
   "price": 9891000,
   "reservedDate": "2026-12-14",
   "status": "reserved"
  },
  {
   "code": "MK-D04-B62",
   "project": "Monark",
   "price": 9602000,
   "reservedDate": "2026-12-14",
   "status": "reserved"
  },
  {
   "code": "MK-D02-A15",
   "project": "Monark",
   "price": 4120000,
   "reservedDate": "2026-12-20",
   "status": "reserved"
  }
 ],
 "updated": "2026-12-27T19:10:08.576389+02:00",
 "counts": {
  "najm": 194,
  "monark": 92,
  "total": 286,
  "reserved": 3
 },
 "events": [
  {
   "id": "2026-12-27-units-added-MK-E18-A11",
   "kind": "added",
   "code": "MK-E18-A11",
   "project": "Monark",
   "price": 10657000,
   "area": 195,
   "date": "2026-12-27"
  },
  {
   "id": "2026-12-20-unit-reserved-MK-D02-A15",
   "kind": "removed",
   "code": "MK-D02-A15",
   "project": "Monark",
   "price": 4120000,
   "area": 63,
   "date": "2026-12-20"
  },
  {
   "id": "2026-12-14-units-added-NJ-C08-B42",
   "kind": "added",
   "code": "NJ-C08-B42",
   "project": "NAJM",
   "price": 8623000,
   "area": 145,
   "date": "2026-12-14"
  },
  {
   "id": "2026-12-14-unit-reserved-MK-D04-B62",
   "kind": "removed",
   "code": "MK-D04-B62",
   "project": "Monark",
   "price": 9602000,
   "area": 175,
   "date": "2026-12-14"
  },
  {
   "id": "2026-12-14-unit-reserved-MK-D03-B62",
   "kind": "removed",
   "code": "MK-D03-B62",
   "project": "Monark",
   "price": 9891000,
   "area": 175,
   "date": "2026-12-14"
  }
 ]
};
