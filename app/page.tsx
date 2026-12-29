export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>Logistics Shift Match</h1>
      <p>Fill warehouse, driver and courier shifts faster in Romania.</p>
      <p><strong>Companies need people yesterday. Workers need shifts. We connect them.</strong></p>

      <section style={{ marginTop: 40 }}>
        <h2>Post a shift</h2>
        <form>
          <input placeholder="Role (warehouse, driver, courier...)" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%' }} />
          <input placeholder="Location" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%' }} />
          <input placeholder="Date & hours" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%' }} />
          <button type="button">Post shift</button>
        </form>
      </section>

      <section style={{ marginTop: 40 }}>
        <h2>Open shifts (example)</h2>
        <ul>
          <li>Warehouse picker – Bucharest West – Tomorrow 06:00-14:00 – 120 RON</li>
          <li>Van driver – Cluj – 3 days – 450 RON/day</li>
        </ul>
      </section>

      <p style={{ marginTop: 40, color: '#666' }}>
        Clean starter ready for real data and payments. Deploy on Vercel.
      </p>
    </main>
  );
}
