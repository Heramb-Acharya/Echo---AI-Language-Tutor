import pg from "pg";
const { Client } = pg;
const client = new Client({
  connectionString: "postgresql://postgres.hfwaxxoacuoyxaydczkb:Echo%40123%21%40%23@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?sslmode=require"
});
async function test() {
  try {
    await client.connect();
    console.log("Connected on 6543!");
    const res = await client.query('SELECT NOW()');
    console.log(res.rows[0]);
    await client.end();
  } catch (err) {
    console.error("6543 failed:", err);
  }
}
test();
