export default {
  async fetch(request) {
    const RPC_URL = "https://thgvaazcmrvxxuadgvgx.supabase.co/rest/v1/rpc/get_proximas_citas_text";
    const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoZ3ZhYXpjbXJ2eHh1YWRndmd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM3ODQwMzIsImV4cCI6MjEwOTM2MDAzMn0.kLJczDZTQ58cR-1LhQmD8TCMBjpKlCSsdofLdN5BAzk";
    try {
      const resp = await fetch(RPC_URL, {
        method: "POST",
        headers: {
          "apikey": ANON,
          "Authorization": "Bearer " + ANON,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_pin: "4826" })
      });
      const data = await resp.json();
      return new Response(data.texto || "No hay más citas hoy", {
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    } catch (e) {
      return new Response("No se pudo cargar las citas", { status: 502 });
    }
  }
};
