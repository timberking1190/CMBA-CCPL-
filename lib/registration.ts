// Central source of truth for registration + pricing copy.
// For a new season: change the dates, the fee, the link and the calendar rows
// (components/calendar.tsx). Everything else on the page follows from these.
const OPENS = '2026-07-06T17:00:00-06:00'
// The last game day in components/calendar.tsx is Saturday, November 7.
const SEASON_ENDS = '2026-11-08T00:00:00-06:00'

export type RegistrationState = 'soon' | 'open' | 'over'

/** Before the opening hour, while it is open, and once the last game day has passed. */
export function registrationState(now: Date = new Date()): RegistrationState {
  if (now.getTime() >= Date.parse(SEASON_ENDS)) return 'over'
  return now.getTime() >= Date.parse(OPENS) ? 'open' : 'soon'
}

const STATE = registrationState()

export const REGISTRATION = {
  isOpen: STATE === 'open',
  isOver: STATE === 'over',
  opensLabel:
    STATE === 'over' ? 'Closed. The 2026 season is over' : 'Opens July 6th at 5pm',
  registerHref: 'https://app.teamlinkt.com/register/find/calgaryminorbasketballassociatio?cid=71977',
  price: '$500',
  priceUnit: STATE === 'over' ? 'per tournament in 2026' : 'per tournament',
  priceLabel: STATE === 'over' ? '$500 per tournament in 2026' : '$500 per tournament',
}
