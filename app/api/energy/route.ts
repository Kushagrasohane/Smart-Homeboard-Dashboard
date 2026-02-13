export async function GET() {
  return Response.json([
    { time: "10am", value: Math.floor(Math.random() * 50) },
    { time: "12pm", value: Math.floor(Math.random() * 50) },
    { time: "2pm", value: Math.floor(Math.random() * 50) },
    { time: "4pm", value: Math.floor(Math.random() * 50) },
    { time: "6pm", value: Math.floor(Math.random() * 50) },
  ]);
}
