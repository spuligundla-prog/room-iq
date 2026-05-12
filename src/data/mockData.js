export const ROOMS = [
  { id: 'r01', name: 'Atlas', floor: 3, wing: 'North', capacity: 2, type: 'Focus Pod', amenities: ['Display','Whiteboard'], status: 'available', currentBooking: null },
  { id: 'r02', name: 'Beacon', floor: 3, wing: 'North', capacity: 4, type: 'Small Huddle', amenities: ['TV','Whiteboard'], status: 'occupied', currentBooking: 'b03' },
  { id: 'r03', name: 'Cascade', floor: 3, wing: 'South', capacity: 6, type: 'Meeting Room', amenities: ['Conference Phone','TV','Whiteboard'], status: 'ghost', currentBooking: 'b01' },
  { id: 'r04', name: 'Drift', floor: 3, wing: 'South', capacity: 8, type: 'Meeting Room', amenities: ['Conference Phone','TV','Whiteboard'], status: 'available', currentBooking: null },
  { id: 'r05', name: 'Eclipse', floor: 4, wing: 'East', capacity: 12, type: 'Large Conference', amenities: ['Video Conf','Conference Phone','TV','Whiteboard'], status: 'ghost', currentBooking: 'b02' },
  { id: 'r06', name: 'Flare', floor: 4, wing: 'East', capacity: 14, type: 'Large Conference', amenities: ['Video Conf','Conference Phone','2xTV','Whiteboard'], status: 'occupied', currentBooking: 'b04' },
  { id: 'r07', name: 'Gradient', floor: 4, wing: 'West', capacity: 20, type: 'Boardroom', amenities: ['Video Conf','Conference Phone','4xTV','Whiteboard','AV'], status: 'available', currentBooking: null },
  { id: 'r08', name: 'Horizon', floor: 5, wing: 'North', capacity: 4, type: 'Small Huddle', amenities: ['TV','Whiteboard'], status: 'available', currentBooking: null },
  { id: 'r09', name: 'Ion', floor: 5, wing: 'South', capacity: 8, type: 'Meeting Room', amenities: ['Conference Phone','TV','Whiteboard'], status: 'releasing', currentBooking: 'b05' },
  { id: 'r10', name: 'Juno', floor: 5, wing: 'West', capacity: 16, type: 'Large Conference', amenities: ['Video Conf','Conference Phone','2xTV','Whiteboard'], status: 'available', currentBooking: null },
];

export const BOOKINGS = [
  {
    id: 'b01', roomId: 'r03', roomName: 'Cascade', floor: 3, capacity: 6,
    organizer: 'Alex Morgan', avatar: 'AM', team: 'Product',
    title: 'Weekly Sync', invited: 6, accepted: 2, declined: 1, noResponse: 3,
    start: '10:00', end: '11:00', date: 'Today',
    predictedAttendance: 2, noShowRisk: 87,
    ghostScore: 91,
    signals: { sensor: 0, badge: 0, wifi: 1, calendar: 30, av: 0 },
    nudgeSent: 2, autoReleaseIn: 8,
    status: 'ghost',
  },
  {
    id: 'b02', roomId: 'r05', roomName: 'Eclipse', floor: 4, capacity: 12,
    organizer: 'Sam Rivera', avatar: 'SR', team: 'Engineering',
    title: 'Sprint Planning', invited: 3, accepted: 3, declined: 0, noResponse: 0,
    start: '10:30', end: '12:00', date: 'Today',
    predictedAttendance: 3, noShowRisk: 74,
    ghostScore: 78,
    signals: { sensor: 0, badge: 0, wifi: 0, calendar: 100, av: 0 },
    nudgeSent: 1, autoReleaseIn: 12,
    status: 'ghost',
  },
  {
    id: 'b03', roomId: 'r02', roomName: 'Beacon', floor: 3, capacity: 4,
    organizer: 'Jordan Kim', avatar: 'JK', team: 'Design',
    title: 'UX Review', invited: 4, accepted: 4, declined: 0, noResponse: 0,
    start: '10:00', end: '11:30', date: 'Today',
    predictedAttendance: 4, noShowRisk: 12,
    ghostScore: 8,
    signals: { sensor: 95, badge: 100, wifi: 90, calendar: 100, av: 85 },
    nudgeSent: 0, autoReleaseIn: null,
    status: 'occupied',
  },
  {
    id: 'b04', roomId: 'r06', roomName: 'Flare', floor: 4, capacity: 14,
    organizer: 'Dana Patel', avatar: 'DP', team: 'Sales',
    title: 'Client Demo Prep', invited: 8, accepted: 7, declined: 0, noResponse: 1,
    start: '10:00', end: '12:00', date: 'Today',
    predictedAttendance: 7, noShowRisk: 18,
    ghostScore: 11,
    signals: { sensor: 88, badge: 92, wifi: 95, calendar: 100, av: 90 },
    nudgeSent: 0, autoReleaseIn: null,
    status: 'occupied',
  },
  {
    id: 'b05', roomId: 'r09', roomName: 'Ion', floor: 5, capacity: 8,
    organizer: 'Chris Wells', avatar: 'CW', team: 'Finance',
    title: 'Budget Review', invited: 5, accepted: 2, declined: 2, noResponse: 1,
    start: '09:30', end: '10:30', date: 'Today',
    predictedAttendance: 2, noShowRisk: 66,
    ghostScore: 62,
    signals: { sensor: 20, badge: 0, wifi: 35, calendar: 40, av: 0 },
    nudgeSent: 3, autoReleaseIn: 3,
    status: 'releasing',
  },
];

export const UTILIZATION_HISTORY = [
  { day: 'Mon', booked: 78, occupied: 52, ghost: 26 },
  { day: 'Tue', booked: 85, occupied: 61, ghost: 24 },
  { day: 'Wed', booked: 92, occupied: 58, ghost: 34 },
  { day: 'Thu', booked: 88, occupied: 65, ghost: 23 },
  { day: 'Fri', booked: 65, occupied: 48, ghost: 17 },
  { day: 'Sat', booked: 12, occupied: 10, ghost: 2 },
  { day: 'Today', booked: 71, occupied: 43, ghost: 28 },
];

export const HOURLY_DEMAND = [
  { hour: '8am', demand: 15, capacity: 100 },
  { hour: '9am', demand: 42, capacity: 100 },
  { hour: '10am', demand: 78, capacity: 100 },
  { hour: '11am', demand: 85, capacity: 100 },
  { hour: '12pm', demand: 55, capacity: 100 },
  { hour: '1pm', demand: 48, capacity: 100 },
  { hour: '2pm', demand: 82, capacity: 100 },
  { hour: '3pm', demand: 90, capacity: 100 },
  { hour: '4pm', demand: 68, capacity: 100 },
  { hour: '5pm', demand: 25, capacity: 100 },
  { hour: '6pm', demand: 8, capacity: 100 },
];

export const AI_INSIGHTS = [
  {
    id: 'i1', type: 'critical', icon: 'ghost',
    title: '3 ghost bookings active right now',
    detail: '~320 sqft wasted. Estimated cost: $48/hr. Auto-release protocols engaged.',
    action: 'Review & Release',
    metric: '91% confidence on Cascade',
  },
  {
    id: 'i2', type: 'warning', icon: 'oversize',
    title: 'Oversizing detected in 47% of bookings this week',
    detail: 'Average room booked at 2.3× needed capacity. Gradient (20-person) booked solo 4 times.',
    action: 'View Patterns',
    metric: '47% oversize rate',
  },
  {
    id: 'i3', type: 'info', icon: 'predict',
    title: 'Peak demand predicted 2–4pm today',
    detail: 'Historical pattern shows 90%+ utilization. 3 rooms currently unbooked — recommend proactive hold.',
    action: 'See Forecast',
    metric: '94% confidence',
  },
  {
    id: 'i4', type: 'success', icon: 'save',
    title: 'Auto-release saved 4.2hrs of capacity this week',
    detail: '6 rooms auto-released, recovered 12 bookable slots. Estimated cost savings: $840.',
    action: 'View Report',
    metric: '+22% utilization',
  },
];

export const FLOOR_MAP = {
  3: [
    { id: 'r01', x: 10, y: 10, w: 18, h: 14, name: 'Atlas', cap: 2 },
    { id: 'r02', x: 32, y: 10, w: 20, h: 14, name: 'Beacon', cap: 4 },
    { id: 'r03', x: 56, y: 10, w: 24, h: 14, name: 'Cascade', cap: 6 },
    { id: 'r04', x: 10, y: 32, w: 24, h: 18, name: 'Drift', cap: 8 },
  ],
  4: [
    { id: 'r05', x: 10, y: 10, w: 30, h: 20, name: 'Eclipse', cap: 12 },
    { id: 'r06', x: 44, y: 10, w: 30, h: 20, name: 'Flare', cap: 14 },
    { id: 'r07', x: 10, y: 38, w: 64, h: 24, name: 'Gradient', cap: 20 },
  ],
  5: [
    { id: 'r08', x: 10, y: 10, w: 20, h: 14, name: 'Horizon', cap: 4 },
    { id: 'r09', x: 34, y: 10, w: 24, h: 14, name: 'Ion', cap: 8 },
    { id: 'r10', x: 10, y: 32, w: 30, h: 20, name: 'Juno', cap: 16 },
  ],
};

export const USER_PROFILE = {
  name: 'Alex Morgan',
  avatar: 'AM',
  team: 'Product',
  noShowRate: 18,
  avgOverbooking: 1.8,
  rightSizingScore: 62,
  sustainabilityScore: 74,
  recentBookings: 12,
  ghostBookings: 2,
};

export const WAITLIST = [
  { id: 'w1', user: 'Taylor Ng', avatar: 'TN', for: 'Any 6-person room', floor: 3, timeSlot: '11:00–12:00', since: '2m ago' },
  { id: 'w2', user: 'Morgan Lee', avatar: 'ML', for: 'Small Huddle', floor: 4, timeSlot: '10:30–11:30', since: '5m ago' },
  { id: 'w3', user: 'Riley Chan', avatar: 'RC', for: 'Any available', floor: 5, timeSlot: '11:00–12:30', since: '8m ago' },
];
