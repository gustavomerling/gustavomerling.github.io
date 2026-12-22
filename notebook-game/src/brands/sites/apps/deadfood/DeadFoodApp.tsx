import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bike, Clock, MapPin, Minus, Plus, Search, ShoppingBag, Star } from 'lucide-react';
import { usePublicItems } from '../../../../device/DeviceContext';
import { useDinnerOrder } from '../../../../device/useDinnerOrder';
import { RouteMap } from '../shared/RouteMap';
import { AccountAvatar } from '../shared/AccountAvatar';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { DEAD_FOOD_ORDERS, DEAD_FOOD_RESTAURANTS, formatPrice, type DeadFoodOrder, type DeadFoodRestaurant } from './deadfoodData';

interface DeadFoodAppProps {
  mobile: boolean;
  onOpenSite: () => void;
  palette: string[];
}

/** Takeout web app: restaurants, dish menus, cart and order tracking. */
export function DeadFoodApp({ mobile, onOpenSite, palette }: DeadFoodAppProps) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<DeadFoodOrder[]>(usePublicItems(DEAD_FOOD_ORDERS));
  const dinner = useDinnerOrder();
  const [refused, setRefused] = useState<string | null>(null);
  const [cartRestaurantId, setCartRestaurantId] = useState<string | null>(null);
  const [pendingRestaurantId, setPendingRestaurantId] = useState<string | null>(null);

  const term = query.trim().toLowerCase();
  const restaurants = useMemo(
    () => DEAD_FOOD_RESTAURANTS.filter((r) => !term || `${r.name} ${r.cuisine} ${r.dishes.map((d) => d.name).join(' ')}`.toLowerCase().includes(term)),
    [term],
  );
  const active: DeadFoodRestaurant | null = DEAD_FOOD_RESTAURANTS.find((r) => r.id === activeId) ?? null;

  const add = (dishId: string) => {
    if (active) setCartRestaurantId(active.id);
    setCart((c) => ({ ...c, [dishId]: (c[dishId] ?? 0) + 1 }));
  };
  const dec = (dishId: string) => setCart((c) => {
    const next = { ...c };
    const n = (next[dishId] ?? 0) - 1;
    if (n <= 0) delete next[dishId]; else next[dishId] = n;
    return next;
  });

  const cartEntries = active
    ? active.dishes.filter((d) => (cart[d.id] ?? 0) > 0).map((d) => ({ dish: d, qty: cart[d.id] ?? 0 }))
    : [];
  const cartTotal = cartEntries.reduce((sum, e) => sum + e.dish.price * e.qty, 0);
  const cartCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);

  // Orders advance on their own — the customer watches, the courier rides.
  useEffect(() => {
    if (dinner) return;
    const timer = setInterval(() => {
      setOrders((prev) => {
        const idx = prev.findIndex((o) => o.status !== 'Delivered');
        if (idx < 0) return prev;
        const next = [...prev];
        const current = next[idx];
        next[idx] = { ...current, status: current.status === 'Preparing' ? 'On the way' : 'Delivered' };
        return next;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [dinner]);

  // In the game the courier follows the routine: the order arrives when dinner is at the reception.
  const arrived = dinner?.arrived;
  useEffect(() => {
    if (arrived === undefined) return;
    setOrders((prev) => prev.map((o) => (o.status === 'Delivered' || !arrived ? o : { ...o, status: 'Delivered' })));
  }, [arrived]);

  const openRestaurant = (id: string) => {
    if (cartCount > 0 && cartRestaurantId && cartRestaurantId !== id) {
      setPendingRestaurantId(id);
      return;
    }
    setActiveId(id);
    setPendingRestaurantId(null);
  };

  const placeOrder = () => {
    if (!active || cartEntries.length === 0) return;
    if (dinner) {
      const problem = dinner.order(cartTotal, active.name);
      setRefused(problem);
      if (problem) return;
    }
    const items = cartEntries.map((e) => `${e.qty}x ${e.dish.name}`).join(', ');
    setOrders((prev) => [{ id: `o${Date.now()}`, restaurant: active.name, items, total: formatPrice(cartTotal), placed: 'now', status: dinner ? 'On the way' : 'Preparing' }, ...prev]);
    setCart({});
    setCartRestaurantId(null);
    setActiveId(null);
  };

  const COURIERS: Record<string, string> = {
    'Norte Kitchen': 'Caio Mota',
    'Rua 9 Comida': 'Duda Reis',
    'Bairro Bakery': 'Igor Sales',
    'After Hours Diner': 'Nadia Prado',
  };
  const activeOrder = orders.find((o) => o.status !== 'Delivered') ?? null;

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="food-delivery" kind="brand" name="Takeout" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={active ? `Search in ${active.name}` : 'Search restaurants or dishes'} aria-label="Search" />
        </span>
      </header>

      {!active ? (
        <>
          <p className="bs-df-hero">We'll take you out. <span>Of hunger.</span></p>
          {pendingRestaurantId && (
            <div className="bs-gh-card bs-df-switchbar" role="alert">
              <span>Switching restaurant discards {cartCount} item{cartCount > 1 ? 's' : ''} from your cart.</span>
              <span className="bs-df-switchactions">
                <button type="button" className="bs-gh-action is-outline" onClick={() => setPendingRestaurantId(null)}>Keep cart</button>
                <button
                  type="button"
                  className="bs-gh-action"
                  onClick={() => { setCart({}); setCartRestaurantId(null); setActiveId(pendingRestaurantId); setPendingRestaurantId(null); }}
                >
                  Discard & switch
                </button>
              </span>
            </div>
          )}
          {restaurants.length === 0 && <p className="bs-gh-empty bs-gh-card">No restaurants match “{query}”.</p>}
          <div className="bs-df-restaurants">
            {restaurants.map((r) => (
              <button key={r.id} type="button" className="bs-df-restaurant bs-gh-card" onClick={() => openRestaurant(r.id)}>
                <div className="bs-df-cover" aria-hidden="true">
                  <ProcImage kind="place" seed={`restaurant:${r.id}`} alt="" />
                  <span className="bs-df-cover-tag">{r.tag}</span>
                  <span className="bs-df-cover-name">{r.name}</span>
                </div>
                <div className="bs-df-rest-body">
                  <div className="bs-df-rest-top">
                    <strong>{r.name}</strong>
                    <span className="bs-df-rating"><Star size={12} aria-hidden /> {r.rating.toFixed(1)} <span>({r.reviews})</span></span>
                  </div>
                  <span className="bs-df-rest-meta">{r.cuisine}</span>
                  <div className="bs-df-rest-foot">
                    <span><Clock size={12} aria-hidden /> {r.time}</span>
                    <span><Bike size={12} aria-hidden /> {r.fee}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="bs-df-menu">
          <button type="button" className="bs-mail-backlink" onClick={() => setActiveId(null)}>
            <ArrowLeft size={14} aria-hidden /> Restaurants
          </button>
          <div className="bs-df-menu-hero">
            <ProcImage kind="place" seed={`restaurant:${active.id}`} alt="" />
            <div className="bs-df-menu-hero-inner">
              <p className="bs-df-menu-kicker">{active.cuisine}</p>
              <h2>{active.name}</h2>
              <div className="bs-df-menu-meta">
                <span className="bs-df-rating is-light"><Star size={12} aria-hidden /> {active.rating.toFixed(1)} ({active.reviews})</span>
                <span><Clock size={12} aria-hidden /> {active.time}</span>
                <span><Bike size={12} aria-hidden /> {active.fee}</span>
              </div>
            </div>
          </div>
          <h3 className="bs-gh-h bs-df-section-title">Menu</h3>
          <div className="bs-df-dishes">
            {active.dishes.filter((d) => !term || `${d.name} ${d.desc}`.toLowerCase().includes(term)).map((d) => {
              const qty = cart[d.id] ?? 0;
              return (
                <article key={d.id} className="bs-gh-card bs-df-dish">
                  <div className="bs-df-dish-photo" aria-hidden="true">
                    <ProcImage kind="food" seed={d.id} alt="" />
                    <span className="bs-df-cover-tag">{d.tag}</span>
                  </div>
                  <div className="bs-df-dish-body">
                    <strong>{d.name}</strong>
                    <p>{d.desc}</p>
                    <div className="bs-df-dish-foot">
                      <span className="bs-df-price">{formatPrice(d.price)}</span>
                      {qty === 0 ? (
                        <button type="button" className="bs-gh-action is-outline bs-df-add" onClick={() => add(d.id)}><Plus size={14} aria-hidden /> Add</button>
                      ) : (
                        <div className="bs-df-qty">
                          <button type="button" onClick={() => dec(d.id)} aria-label={`Remove one ${d.name}`}><Minus size={14} aria-hidden /></button>
                          <span>{qty}</span>
                          <button type="button" onClick={() => add(d.id)} aria-label={`Add one ${d.name}`}><Plus size={14} aria-hidden /></button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {active.dishes.every((d) => term && !`${d.name} ${d.desc}`.toLowerCase().includes(term)) && <p className="bs-gh-empty bs-gh-card">No dishes match “{query}”.</p>}
          {cartEntries.length > 0 && (
            <div className="bs-df-cart bs-gh-card">
              <div className="bs-df-cart-top">
                <span className="bs-df-cart-title"><ShoppingBag size={16} aria-hidden /> Your order</span>
                <span className="bs-gh-muted"><MapPin size={12} aria-hidden /> Deliver to Corridor 12</span>
              </div>
              <div className="bs-df-cart-lines">
                {cartEntries.map((e) => (
                  <p key={e.dish.id} className="bs-gs-row"><span>{e.qty}x {e.dish.name}</span><span>{formatPrice(e.dish.price * e.qty)}</span></p>
                ))}
                <p className="bs-gs-row bs-ff-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></p>
              </div>
              {refused && <p className="bs-mail-error" role="alert">{refused}</p>}
              <button type="button" className="bs-gh-action bs-ride-cta" onClick={placeOrder}>Place order · {cartCount} item{cartCount > 1 ? 's' : ''}</button>
            </div>
          )}
        </div>
      )}

      {activeOrder && (
        <section className="bs-gh-card bs-df-courier" aria-label="Delivery tracking">
          <div className="bs-df-courier-top">
            <AccountAvatar seed={COURIERS[activeOrder.restaurant] ?? 'Courier'} />
            <span className="bs-gh-persontext">
              <strong>{COURIERS[activeOrder.restaurant] ?? 'Courier'} is delivering your {activeOrder.restaurant} order</strong>
              <span className="bs-gh-muted"><Bike size={12} aria-hidden /> {activeOrder.status === 'Preparing' ? 'At the counter, getting ready' : 'On the way to Corridor 12'}</span>
            </span>
            <span className={`bs-ff-status is-${activeOrder.status.toLowerCase().replace(/\s+/g, '-')}`}>{activeOrder.status}</span>
          </div>
          <RouteMap
            from={{ x: 14, y: 72, label: activeOrder.restaurant.split(' ')[0] }}
            to={{ x: 84, y: 26, label: 'Corridor 12' }}
            route={[[14, 72], [14, 48], [52, 48], [52, 26], [84, 26]]}
            progress={activeOrder.status === 'Preparing' ? 0.15 : 0.65}
            accent={palette[2] ?? '#c5362b'}
            ink={palette[3] ?? '#2a241e'}
            label={`Delivery route from ${activeOrder.restaurant}`}
          />
        </section>
      )}

      <section className="bs-ride-history" aria-label="Orders">
        <h3 className="bs-gh-h">Orders</h3>
        {orders.length === 0 ? <p className="bs-gh-empty bs-gh-card">No orders yet.</p> : (
          <div className="bs-ride-trips">
            {orders.map((o) => (
              <article key={o.id} className="bs-gh-card bs-ride-trip">
                <span className="bs-df-orderthumb" aria-hidden>
                  <ProcImage kind="place" seed={`restaurant:${o.restaurant}`} alt="" />
                </span>
                <div className="bs-ride-trip-main">
                <div className="bs-ride-trip-top">
                  <span className="bs-ride-trip-route"><strong>{o.restaurant}</strong><span>{o.items}</span></span>
                  <strong className="bs-ride-trip-fare">{o.total}</strong>
                </div>
                <div className="bs-ride-trip-meta">
                  <span className="bs-gh-muted">{o.placed}</span>
                  <span className="bs-df-order-status">
                    <span className={`bs-ff-status is-${o.status.toLowerCase().replace(/\s+/g, '-')}`}>{o.status}</span>
                    {o.status !== 'Delivered' && <span className="bs-gh-muted">updates on its own…</span>}
                  </span>
                </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Takeout — we'll take you out. Of hunger.
      </button>
    </div>
  );
}
