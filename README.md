# Logistics Shift Match Romania

Simple platform that matches temporary workers, drivers, and warehouse staff with companies that desperately need them.

## Why this exists

Romania has chronic shortages in transport and logistics:
- Thousands of open positions for truck drivers, couriers, warehouse handlers every month.
- Construction and manufacturing also short.
- Companies lose money when they can't ship or unload.
- Foreign workers are one solution; better matching of local + available talent is another.

Demand >> supply in operational roles.

## Profit model

- Commission per filled shift / placement (50-150 RON)
- Monthly subscription for companies: 199-499 RON for unlimited postings + priority matching
- Premium for verified / fast-response workers

Start small: 100 placements/month can clear decent profit with low overhead.

## Tech (KISS)

- Next.js + Tailwind → Vercel in minutes
- Add Supabase later for real data
- Stripe for company billing
- Clean, readable code. No unnecessary layers.

## Quick start

```bash
npm install
npm run dev
```

## Action plan – practical steps

1. **Week 1 – Talk to real people**
   - Call 5 warehouse managers or logistics firms in Bucharest / Ilfov / Constanta.
   - Ask: how do you fill last-minute shifts today? What would you pay for reliable workers?

2. **Week 2 – Soft launch**
   - Use this repo as base.
   - Manually list 20-30 available workers (Facebook groups, OLX, student groups).
   - Post 10 real jobs from companies you talk to.

3. **Month 1 – First money**
   - Charge companies a small fee per successful shift or a monthly flat.
   - Focus on one city first.

4. **Scale**
   - Add ratings and verification.
   - Expand to drivers and construction temps.
   - Automate notifications.
   - Partner with existing staffing agencies as a tech layer.

## Architecture

Single flow: Company posts shift → Workers apply / get notified → Confirm → Done.

Keep the codebase boring and maintainable. That's enterprise-grade in practice.

## License

MIT
