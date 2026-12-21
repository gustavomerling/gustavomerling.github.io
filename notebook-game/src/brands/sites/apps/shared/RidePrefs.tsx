export interface RidePrefsValue {
  pickup: string;
  customPickup: string;
  payment: string;
}

export const RIDE_PICKUPS = ['Current location', 'Home — Palm Street, 120', 'Work — Central Office', 'Other address…'] as const;

export const RIDE_PAYMENTS = ['Debit •••• 4821', 'Estate Bank checking', 'Cash to the driver'] as const;

export function ridePickupLabel(value: RidePrefsValue): string {
  return value.pickup === 'Other address…' ? value.customPickup.trim() || 'Other address' : value.pickup;
}

interface RidePrefsProps {
  value: RidePrefsValue;
  onChange: (value: RidePrefsValue) => void;
}

/** Pickup + payment choices shared by the two ride apps (no more fixed text). */
export function RidePrefs({ value, onChange }: RidePrefsProps) {
  return (
    <div className="bs-ride-prefs">
      <label className="bs-rep-field">
        <span>Pickup</span>
        <select value={value.pickup} onChange={(e) => onChange({ ...value, pickup: e.target.value })}>
          {RIDE_PICKUPS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      {value.pickup === 'Other address…' && (
        <label className="bs-rep-field">
          <span>Pickup address</span>
          <input
            type="text"
            value={value.customPickup}
            onChange={(e) => onChange({ ...value, customPickup: e.target.value })}
            placeholder="Street and number"
          />
        </label>
      )}
      <label className="bs-rep-field">
        <span>Payment</span>
        <select value={value.payment} onChange={(e) => onChange({ ...value, payment: e.target.value })}>
          {RIDE_PAYMENTS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
